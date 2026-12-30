/* Asesorfy — visor y validador de ficheros Norma 43 (Cuaderno 43 AEB/CECA/UNACC, junio 2012).
   Todo se procesa en el navegador: el fichero no se envía a ningún servidor.
   El núcleo (N43.decode, N43.parse, N43.xlsx, N43.csv, N43.sample) también se puede cargar en Node para probarlo. */
(function (root) {
  'use strict';

  /* ---------- Tablas del cuaderno ---------- */
  var CONCEPTOS = {
    '01': 'Talones, reintegros', '02': 'Abonarés, entregas, ingresos', '03': 'Domiciliados, recibos, letras, pagos por su cuenta',
    '04': 'Giros, transferencias, traspasos, cheques', '05': 'Amortizaciones de préstamos, créditos, etc.', '06': 'Remesas de efectos',
    '07': 'Suscripciones, dividendos pasivos, canjes', '08': 'Dividendos, cupones, prima de junta, amortizaciones', '09': 'Operaciones de bolsa y compraventa de valores',
    '10': 'Cheques gasolina', '11': 'Cajero automático', '12': 'Tarjetas de crédito y débito', '13': 'Operaciones con el extranjero',
    '14': 'Devoluciones e impagados', '15': 'Nóminas y seguros sociales', '16': 'Timbres, corretaje, póliza',
    '17': 'Intereses, comisiones, custodia, gastos e impuestos', '98': 'Anulaciones y correcciones de asiento', '99': 'Varios'
  };
  var DIVISAS = { '036': 'AUD', '124': 'CAD', '208': 'DKK', '392': 'JPY', '554': 'NZD', '578': 'NOK', '752': 'SEK', '756': 'CHF', '826': 'GBP', '840': 'USD', '978': 'EUR' };
  var ENTIDADES = {
    '0019': 'Deutsche Bank', '0049': 'Banco Santander', '0073': 'Openbank', '0081': 'Banco Sabadell', '0128': 'Bankinter',
    '0182': 'BBVA', '0186': 'Banco Mediolanum', '0239': 'EVO Banco', '1465': 'ING', '2080': 'Abanca', '2085': 'Ibercaja',
    '2095': 'Kutxabank', '2100': 'CaixaBank', '2103': 'Unicaja', '3058': 'Cajamar'
  };

  /* ---------- Lectura del fichero ---------- */
  // Código de página 850 (el que recomienda el cuaderno para ASCII) solo para las letras del español.
  var CP850 = { 0x80: 'Ç', 0x81: 'ü', 0x82: 'é', 0x87: 'ç', 0x90: 'É', 0x9A: 'Ü', 0xA0: 'á', 0xA1: 'í', 0xA2: 'ó', 0xA3: 'ú', 0xA4: 'ñ', 0xA5: 'Ñ', 0xA6: 'ª', 0xA7: 'º', 0xB5: 'Á', 0xD6: 'Í', 0xE0: 'Ó', 0xE9: 'Ú', 0xD5: '€' };
  var SPANISH = /[ÑÁÉÍÓÚÜÇñáéíóúüç]/g;
  function decode(bytes) {
    if (typeof bytes === 'string') return { text: bytes, encoding: 'texto' };
    var u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    try { return { text: new TextDecoder('utf-8', { fatal: true }).decode(u8).replace(/^\uFEFF/, ''), encoding: 'UTF-8' }; } catch (e) { /* no es UTF-8 */ }
    var w = new TextDecoder('windows-1252').decode(u8);
    var c = '';
    for (var i = 0; i < u8.length; i++) { var b = u8[i]; c += b < 0x80 ? String.fromCharCode(b) : (CP850[b] || '?'); }
    var sw = (w.match(SPANISH) || []).length, sc = (c.match(SPANISH) || []).length;
    return sc > sw ? { text: c, encoding: 'ASCII 850 (MS-DOS)' } : { text: w, encoding: 'Windows-1252 / Latin-1' };
  }

  function splitLines(text) {
    var lines = text.replace(/\r\n?/g, '\n').split('\n');
    while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();
    // Algunos bancos entregan los registros de 80 caracteres seguidos, sin saltos de línea.
    if (lines.length === 1 && lines[0].length > 80 && lines[0].length % 80 === 0) {
      var one = lines[0], out = [];
      for (var i = 0; i < one.length; i += 80) out.push(one.slice(i, i + 80));
      return { lines: out, joined: true };
    }
    return { lines: lines, joined: false };
  }

  /* ---------- Utilidades ---------- */
  var f = function (l, a, b) { return l.slice(a - 1, b); }; // posiciones del cuaderno, de 1 a 80
  var digits = function (s) { return /^\d+$/.test(s); };
  function cents(s) { return digits(s) ? parseInt(s, 10) : NaN; }
  function date(s) {
    if (!/^\d{6}$/.test(s)) return null;
    var yy = +s.slice(0, 2), m = +s.slice(2, 4), d = +s.slice(4, 6), y = yy < 70 ? 2000 + yy : 1900 + yy;
    var dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return { y: y, m: m, d: d, iso: y + '-' + pad(m) + '-' + pad(d), es: pad(d) + '/' + pad(m) + '/' + y, t: dt.getTime() };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function money(c, cur) {
    var neg = c < 0, v = Math.abs(c), s = String(Math.floor(v / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + pad(v % 100);
    return (neg ? '−' : '') + s + (cur === 'EUR' || !cur ? ' €' : ' ' + cur);
  }

  /* ---------- Análisis y validación ---------- */
  function parse(text) {
    var sl = splitLines(text), lines = sl.lines;
    var issues = [], accounts = [], acc = null, mov = null, endSeen = false, footer = null, shortLines = 0, records = 0;
    function add(level, line, msg) { issues.push({ level: level, line: line, msg: msg }); }

    if (sl.joined) add('info', 0, 'El fichero no tenía saltos de línea; se ha leído en bloques de 80 caracteres.');
    if (!lines.length) { add('error', 0, 'El fichero está vacío.'); return result(); }

    for (var i = 0; i < lines.length; i++) {
      var n = i + 1, raw = lines[i];
      if (raw.trim() === '') { add('warn', n, 'Línea en blanco: el cuaderno no la contempla y algunos programas la rechazan.'); continue; }
      if (raw.length > 80) { add('error', n, 'La línea tiene ' + raw.length + ' caracteres; cada registro debe tener 80.'); }
      if (raw.length < 80) shortLines++;
      var l = (raw + new Array(81).join(' ')).slice(0, 80), code = f(l, 1, 2);
      if (endSeen) { add('error', n, 'Hay datos después del registro de fin de fichero (88).'); break; }
      if (code !== '88') records++;

      if (code === '11') {
        if (acc && !acc.closed) add('error', n, 'Empieza una cuenta nueva sin cerrar la anterior con un registro 33.');
        var ini = date(f(l, 21, 26)), fin = date(f(l, 27, 32)), sInit = cents(f(l, 34, 47)), dh = f(l, 33, 33);
        acc = {
          line: n, entidad: f(l, 3, 6), oficina: f(l, 7, 10), cuenta: f(l, 11, 20), ini: ini, fin: fin,
          saldoIni: dh === '1' ? -sInit : sInit, divisaCod: f(l, 48, 50), modalidad: f(l, 51, 51), titular: f(l, 52, 77).trim(),
          movs: [], debeN: 0, debe: 0, haberN: 0, haber: 0, closed: false
        };
        acc.divisa = DIVISAS[acc.divisaCod] || acc.divisaCod;
        acc.banco = ENTIDADES[acc.entidad] || '';
        acc.id = acc.entidad + ' ' + acc.oficina + ' ' + acc.cuenta;
        if (!digits(acc.entidad) || !digits(acc.oficina) || !digits(acc.cuenta)) add('error', n, 'Entidad, oficina o número de cuenta no son numéricos.');
        if (!ini) add('error', n, 'La fecha inicial (posiciones 21-26) no es una fecha válida AAMMDD: «' + f(l, 21, 26) + '».');
        if (!fin) add('error', n, 'La fecha final (posiciones 27-32) no es una fecha válida AAMMDD: «' + f(l, 27, 32) + '».');
        if (ini && fin && ini.t > fin.t) add('error', n, 'La fecha inicial es posterior a la final.');
        if (dh !== '1' && dh !== '2') add('error', n, 'La clave del saldo inicial (posición 33) debe ser 1 (deudor) o 2 (acreedor); vale «' + dh + '».');
        if (isNaN(sInit)) add('error', n, 'El saldo inicial (posiciones 34-47) no es numérico.');
        if (!digits(acc.divisaCod)) add('error', n, 'La clave de divisa (posiciones 48-50) no es numérica.');
        if (['1', '2', '3'].indexOf(acc.modalidad) < 0) add('warn', n, 'La modalidad de información (posición 51) debería ser 1, 2 o 3; vale «' + acc.modalidad + '».');
        accounts.push(acc); mov = null;
      } else if (code === '22') {
        if (!acc || acc.closed) { add('error', n, 'Movimiento (22) fuera de una cuenta: falta el registro de cabecera 11.'); mov = null; continue; }
        var fo = date(f(l, 11, 16)), fv = date(f(l, 17, 22)), imp = cents(f(l, 29, 42)), k = f(l, 28, 28);
        mov = {
          line: n, oficina: f(l, 7, 10).trim(), fOp: fo, fVal: fv, comun: f(l, 23, 24), propio: f(l, 25, 27), dh: k,
          importe: isNaN(imp) ? 0 : (k === '1' ? -imp : imp), doc: f(l, 43, 52).trim(), ref1: /^0*$/.test(f(l, 53, 64).trim()) ? '' : f(l, 53, 64).trim(), ref2: f(l, 65, 80).trim(),
          concepto: [], n23: 0, divOrig: '', impOrig: null
        };
        if (!fo) add('error', n, 'La fecha de operación (posiciones 11-16) no es válida: «' + f(l, 11, 16) + '».');
        if (!fv) add('error', n, 'La fecha valor (posiciones 17-22) no es válida: «' + f(l, 17, 22) + '».');
        if (fo && acc.ini && acc.fin && (fo.t < acc.ini.t || fo.t > acc.fin.t)) add('warn', n, 'La fecha de operación ' + fo.es + ' queda fuera del periodo del extracto (' + acc.ini.es + ' – ' + acc.fin.es + ').');
        if (k !== '1' && k !== '2') add('error', n, 'La clave debe/haber (posición 28) debe ser 1 o 2; vale «' + k + '».');
        if (isNaN(imp)) add('error', n, 'El importe (posiciones 29-42) no es numérico.');
        if (!CONCEPTOS[mov.comun]) add('warn', n, 'Concepto común «' + mov.comun + '» desconocido (el anexo 2 va del 01 al 17, más 98 y 99).');
        if (k === '1') { acc.debeN++; acc.debe += isNaN(imp) ? 0 : imp; } else if (k === '2') { acc.haberN++; acc.haber += isNaN(imp) ? 0 : imp; }
        acc.movs.push(mov);
      } else if (code === '23') {
        if (!mov) { add('error', n, 'Registro complementario (23) sin un movimiento 22 delante.'); continue; }
        var cd = f(l, 3, 4), expected = pad(mov.n23 + 1);
        if (mov.n23 >= 5) add('error', n, 'Más de 5 registros complementarios de concepto para el mismo movimiento.');
        else if (cd !== expected) add('warn', n, 'El código de dato del complementario debería ser ' + expected + '; vale «' + cd + '».');
        mov.n23++;
        [f(l, 5, 42).trim(), f(l, 43, 80).trim()].forEach(function (t) { if (t) mov.concepto.push(t); });
      } else if (code === '24') {
        if (!mov) { add('error', n, 'Registro de equivalencia (24) sin un movimiento 22 delante.'); continue; }
        var io = cents(f(l, 8, 21));
        if (f(l, 3, 4) !== '01') add('warn', n, 'El código de dato del registro 24 debería ser 01.');
        if (isNaN(io)) add('error', n, 'El importe en divisa de origen (posiciones 8-21) no es numérico.');
        mov.divOrig = DIVISAS[f(l, 5, 7)] || f(l, 5, 7); mov.impOrig = isNaN(io) ? null : io;
      } else if (code === '33') {
        if (!acc || acc.closed) { add('error', n, 'Registro final de cuenta (33) sin cabecera 11.'); continue; }
        var t = { entidad: f(l, 3, 6), oficina: f(l, 7, 10), cuenta: f(l, 11, 20), debeN: cents(f(l, 21, 25)), debe: cents(f(l, 26, 39)), haberN: cents(f(l, 40, 44)), haber: cents(f(l, 45, 58)), k: f(l, 59, 59), saldo: cents(f(l, 60, 73)), divisa: f(l, 74, 76) };
        acc.closed = true; acc.close = n;
        acc.saldoFin = t.k === '1' ? -t.saldo : t.saldo;
        if (t.entidad + t.oficina + t.cuenta !== acc.entidad + acc.oficina + acc.cuenta) add('error', n, 'La cuenta del registro final (' + t.entidad + ' ' + t.oficina + ' ' + t.cuenta + ') no coincide con la de la cabecera (' + acc.id + ').');
        if (t.debeN !== acc.debeN) add('error', n, 'El registro final dice ' + t.debeN + ' apuntes al debe y hay ' + acc.debeN + '.');
        if (t.haberN !== acc.haberN) add('error', n, 'El registro final dice ' + t.haberN + ' apuntes al haber y hay ' + acc.haberN + '.');
        if (t.debe !== acc.debe) add('error', n, 'El total del debe declarado (' + money(t.debe, acc.divisa) + ') no cuadra con la suma de los movimientos (' + money(acc.debe, acc.divisa) + ').');
        if (t.haber !== acc.haber) add('error', n, 'El total del haber declarado (' + money(t.haber, acc.divisa) + ') no cuadra con la suma de los movimientos (' + money(acc.haber, acc.divisa) + ').');
        if (t.k !== '1' && t.k !== '2') add('error', n, 'La clave del saldo final (posición 59) debe ser 1 o 2; vale «' + t.k + '».');
        if (isNaN(t.saldo)) add('error', n, 'El saldo final (posiciones 60-73) no es numérico.');
        if (t.divisa !== acc.divisaCod) add('error', n, 'La divisa del registro final (' + t.divisa + ') no coincide con la de la cabecera (' + acc.divisaCod + ').');
        var calc = acc.saldoIni + acc.haber - acc.debe;
        acc.saldoCalc = calc;
        if (!isNaN(t.saldo) && calc !== acc.saldoFin) add('error', n, 'Descuadre de saldo en la cuenta ' + acc.id + ': saldo inicial + haber − debe = ' + money(calc, acc.divisa) + ', pero el fichero declara ' + money(acc.saldoFin, acc.divisa) + ' (diferencia de ' + money(acc.saldoFin - calc, acc.divisa) + ').');
        mov = null;
      } else if (code === '88') {
        endSeen = true;
        footer = { line: n, count: cents(f(l, 21, 26)) };
        if (f(l, 3, 20) !== '999999999999999999') add('warn', n, 'Las posiciones 3-20 del registro 88 deberían ser dieciocho nueves.');
        if (acc && !acc.closed) add('error', n, 'El fichero termina sin el registro final (33) de la última cuenta.');
        if (isNaN(footer.count)) add('error', n, 'El número de registros (posiciones 21-26) no es numérico.');
        else if (footer.count !== records) add('error', n, 'El registro 88 declara ' + footer.count + ' registros y el fichero tiene ' + records + ' (sin contar el propio 88).');
      } else {
        add('error', n, 'Código de registro «' + code + '» desconocido: solo existen 11, 22, 23, 24, 33 y 88.');
      }
    }
    if (!endSeen) {
      add('error', lines.length, 'Falta el registro de fin de fichero (88).');
      if (acc && !acc.closed) add('error', lines.length, 'La última cuenta no tiene registro final (33).');
    }
    if (!accounts.length) add('error', 0, 'No hay ninguna cabecera de cuenta (11): puede que no sea un fichero Norma 43.');
    if (shortLines) add('info', 0, shortLines + (shortLines === 1 ? ' línea tenía' : ' líneas tenían') + ' menos de 80 caracteres (suele ser porque se quitaron los espacios finales); se han completado con espacios.');

    // Saldo acumulado tras cada movimiento.
    accounts.forEach(function (a) { var s = a.saldoIni; a.movs.forEach(function (m) { s += m.importe; m.saldo = s; }); if (a.saldoFin === undefined) a.saldoCalc = s; });
    return result();

    function result() {
      var errors = issues.filter(function (x) { return x.level === 'error'; }).length;
      var warns = issues.filter(function (x) { return x.level === 'warn'; }).length;
      return { accounts: accounts, issues: issues, errors: errors, warns: warns, lines: lines.length, records: records, footer: footer };
    }
  }

  /* ---------- Exportar ---------- */
  var COLS = ['Cuenta', 'Titular', 'Fecha operación', 'Fecha valor', 'Concepto común', 'Descripción del concepto común', 'Concepto propio', 'Concepto', 'Importe', 'Debe', 'Haber', 'Saldo', 'Divisa', 'Nº documento', 'Referencia 1', 'Referencia 2', 'Oficina origen', 'Divisa de origen', 'Importe en divisa de origen'];
  function rows(res) {
    var out = [];
    res.accounts.forEach(function (a) {
      a.movs.forEach(function (m) {
        out.push([a.id, a.titular, m.fOp, m.fVal, m.comun, CONCEPTOS[m.comun] || '', m.propio, m.concepto.join(' · '), m.importe / 100,
          m.importe < 0 ? -m.importe / 100 : null, m.importe > 0 ? m.importe / 100 : null, m.saldo / 100, a.divisa, m.doc, m.ref1, m.ref2, m.oficina, m.divOrig, m.impOrig == null ? null : m.impOrig / 100]);
      });
    });
    return out;
  }
  var ACC_COLS = ['Cuenta', 'Entidad', 'Titular', 'Desde', 'Hasta', 'Saldo inicial', 'Apuntes al debe', 'Total debe', 'Apuntes al haber', 'Total haber', 'Saldo final', 'Divisa'];
  function accRows(res) {
    return res.accounts.map(function (a) {
      return [a.id, a.banco ? a.entidad + ' ' + a.banco : a.entidad, a.titular, a.ini, a.fin, a.saldoIni / 100, a.debeN, a.debe / 100, a.haberN, a.haber / 100, (a.saldoFin !== undefined ? a.saldoFin : a.saldoCalc) / 100, a.divisa];
    });
  }

  function csv(res) {
    var cell = function (v) {
      if (v == null) return '';
      if (typeof v === 'object' && v.es) return v.es;
      if (typeof v === 'number') return v.toFixed(2).replace('.', ',');
      var s = String(v);
      return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    return '\uFEFF' + [COLS].concat(rows(res)).map(function (r) { return r.map(cell).join(';'); }).join('\r\n') + '\r\n';
  }

  // XLSX mínimo (Office Open XML) sin librerías: ZIP sin compresión.
  var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    files.forEach(function (fl) {
      var name = enc.encode(fl.name), data = enc.encode(fl.data), crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, 0, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true);
      h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true);
      c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true);
      c.setUint16(30, 0, true); c.setUint16(32, 0, true); c.setUint16(34, 0, true); c.setUint16(36, 0, true);
      c.setUint32(38, 0, true); c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var cSize = central.reduce(function (s, p) { return s + p.length; }, 0);
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
    e.setUint32(12, cSize, true); e.setUint32(16, offset, true);
    var all = parts.concat(central, [new Uint8Array(e.buffer)]), len = all.reduce(function (s, p) { return s + p.length; }, 0);
    var out = new Uint8Array(len), o = 0;
    all.forEach(function (p) { out.set(p, o); o += p.length; });
    return out;
  }
  function xesc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''); }
  function colName(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function sheet(head, data, widths, moneyCols) {
    var x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    x += '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>';
    x += '<cols>' + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>';
    [head].concat(data).forEach(function (r, ri) {
      x += '<row r="' + (ri + 1) + '">';
      r.forEach(function (v, ci) {
        var ref = colName(ci) + (ri + 1);
        if (v == null || v === '') return;
        if (ri === 0) x += '<c r="' + ref + '" t="inlineStr" s="1"><is><t>' + xesc(v) + '</t></is></c>';
        else if (typeof v === 'object' && v.t != null) x += '<c r="' + ref + '" s="2"><v>' + (v.t / 86400000 + 25569) + '</v></c>';
        else if (typeof v === 'number') x += '<c r="' + ref + '"' + (moneyCols.indexOf(ci) >= 0 ? ' s="3"' : '') + '><v>' + v + '</v></c>';
        else x += '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + xesc(v) + '</t></is></c>';
      });
      x += '</row>';
    });
    x += '</sheetData><autoFilter ref="A1:' + colName(head.length - 1) + (data.length + 1) + '"/></worksheet>';
    return x;
  }
  function xlsx(res) {
    var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    var wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Movimientos" sheetId="1" r:id="rId1"/><sheet name="Cuentas" sheetId="2" r:id="rId2"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Movimientos!$A$1:$' + colName(COLS.length - 1) + '$' + (rows(res).length + 1) + '</definedName></definedNames></workbook>';
    var wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    return zip([
      { name: '[Content_Types].xml', data: ct }, { name: '_rels/.rels', data: rels },
      { name: 'xl/workbook.xml', data: wb }, { name: 'xl/_rels/workbook.xml.rels', data: wbRels }, { name: 'xl/styles.xml', data: styles },
      { name: 'xl/worksheets/sheet1.xml', data: sheet(COLS, rows(res), [26, 22, 12, 12, 9, 30, 9, 44, 12, 12, 12, 13, 7, 13, 15, 18, 9, 9, 13], [8, 9, 10, 11, 18]) },
      { name: 'xl/worksheets/sheet2.xml', data: sheet(ACC_COLS, accRows(res), [26, 22, 24, 12, 12, 14, 9, 14, 9, 14, 14, 7], [5, 7, 9, 10]) }
    ]);
  }

  /* ---------- Fichero de ejemplo (datos inventados) ---------- */
  function sample() {
    var R = function (s, n) { s = String(s); return s.length >= n ? s.slice(0, n) : s + new Array(n - s.length + 1).join(' '); };
    var Z = function (v, n) { v = String(v); return new Array(n - v.length + 1).join('0') + v; };
    var movs = [
      ['260102', '02', '010', 2, 184050, 'TRANSF. CLIENTE OBRAS NORTE SL', 'FACTURA 2025-118'],
      ['260105', '03', '025', 1, 12099, 'RECIBO TELEFONIA E INTERNET', 'ENERO 2026'],
      ['260108', '12', '040', 1, 4735, 'COMPRA TARJETA 4281 PAPELERIA CENTRO', ''],
      ['260112', '04', '012', 1, 95000, 'TRANSFERENCIA A PROVEEDOR MATERIALES', 'FRA A-2291'],
      ['260115', '15', '031', 1, 210000, 'PAGO NOMINAS ENERO', ''],
      ['260120', '13', '070', 2, 56010, 'TRANSFERENCIA RECIBIDA DEL EXTRANJERO', 'INVOICE 7781'],
      ['260126', '17', '090', 1, 1850, 'COMISION MANTENIMIENTO CUENTA', ''],
      ['260130', '02', '010', 2, 72600, 'INGRESO EN EFECTIVO', '']
    ];
    var out = [], debeN = 0, debe = 0, haberN = 0, haber = 0, ini = 1250000;
    out.push('11' + '9999' + '0001' + '0123456789' + '260101' + '260131' + '2' + Z(ini, 14) + '978' + '3' + R('EMPRESA DE EJEMPLO SL', 26) + '   ');
    movs.forEach(function (m, i) {
      if (m[3] === 1) { debeN++; debe += m[4]; } else { haberN++; haber += m[4]; }
      out.push('22' + '    ' + '0001' + m[0] + m[0] + m[1] + m[2] + m[3] + Z(m[4], 14) + Z(i + 1, 10) + Z(0, 12) + R('', 16));
      out.push('23' + '01' + R(m[5], 38) + R(m[6], 38));
      if (m[1] === '13') out.push('24' + '01' + '840' + Z(61000, 14) + R('', 59));
    });
    var fin = ini + haber - debe;
    out.push('33' + '9999' + '0001' + '0123456789' + Z(debeN, 5) + Z(debe, 14) + Z(haberN, 5) + Z(haber, 14) + (fin < 0 ? '1' : '2') + Z(Math.abs(fin), 14) + '978' + '    ');
    out.push('88' + '999999999999999999' + Z(out.length, 6) + R('', 54));
    return out.join('\r\n') + '\r\n';
  }

  var N43 = { decode: decode, parse: parse, csv: csv, xlsx: xlsx, sample: sample, money: money, CONCEPTOS: CONCEPTOS, ENTIDADES: ENTIDADES };
  if (typeof module !== 'undefined' && module.exports) { module.exports = N43; return; }
  root.N43 = N43;

  /* ---------- Interfaz ---------- */
  var app = document.querySelector('[data-n43]');
  if (!app) return;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var input = $('input[type=file]', app), drop = $('.n43-drop', app), out = $('[data-n43-out]'), current = null, fileBase = 'norma43';
  var track = function (name, props) { if (window.asesorfyTrack) window.asesorfyTrack(name, props || {}); };
  var h = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  function load(bytes, name) {
    var d = decode(bytes);
    current = parse(d.text);
    current.encoding = d.encoding;
    fileBase = (name || 'norma43').replace(/\.[^.]+$/, '') || 'norma43';
    render(current, name);
    track('n43_loaded', { accounts: current.accounts.length, movements: current.accounts.reduce(function (s, a) { return s + a.movs.length; }, 0), errors: current.errors, warns: current.warns, sample: name === 'ejemplo-norma43.n43' });
  }
  input.addEventListener('change', function () { var fl = input.files[0]; if (fl) readFile(fl); });
  ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { var fl = e.dataTransfer.files[0]; if (fl) readFile(fl); });
  function readFile(fl) {
    if (fl.size > 20 * 1024 * 1024) { notice('El fichero pesa más de 20 MB; no parece un Norma 43.'); return; }
    if (/\.pdf$/i.test(fl.name) || fl.type === 'application/pdf') { notice('<b>Esto es un PDF, no un fichero Norma 43.</b> El Norma 43 es un fichero de texto que se descarga desde la banca online de empresa: más abajo te explicamos cómo encontrarlo. ¿Solo tienes el extracto en PDF? Estamos preparando un convertidor de PDF a Norma 43; <a href="#espera-pdf">apúntate para probarlo</a>.'); track('n43_pdf_dropped'); return; }
    var r = new FileReader();
    r.onload = function () { load(new Uint8Array(r.result), fl.name); };
    r.readAsArrayBuffer(fl);
  }
  $('[data-n43-sample]', app).addEventListener('click', function () { load(sample(), 'ejemplo-norma43.n43'); });
  // Enlace directo a la demo: /herramientas/norma-43-a-excel#ejemplo
  if (location.hash === '#ejemplo') load(sample(), 'ejemplo-norma43.n43');
  $('[data-n43-paste]', app).addEventListener('click', function () {
    var ta = $('textarea', app); ta.hidden = !ta.hidden; if (!ta.hidden) ta.focus();
  });
  $('textarea', app).addEventListener('input', function (e) { if (e.target.value.trim().length >= 80) load(e.target.value, 'texto-pegado.n43'); });

  function notice(html) { out.innerHTML = '<div class="n43-alert">' + html + '</div>'; out.hidden = false; out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function render(res, name) {
    var movs = res.accounts.reduce(function (s, a) { return s + a.movs.length; }, 0);
    var status = res.errors ? 'err' : res.warns ? 'warn' : 'ok';
    var title = res.errors ? res.errors + (res.errors === 1 ? ' error' : ' errores') + ' en el fichero' : res.warns ? 'Fichero válido, con ' + res.warns + (res.warns === 1 ? ' aviso' : ' avisos') : 'Fichero válido: todo cuadra';
    var x = '<div class="n43-status ' + status + '"><b>' + title + '</b><span>' + h(name) + ' · ' + res.accounts.length + (res.accounts.length === 1 ? ' cuenta' : ' cuentas') + ' · ' + movs + ' movimientos' + (res.encoding !== 'texto' ? ' · codificación ' + h(res.encoding) : '') + '</span></div>';
    if (res.accounts.length) {
      x += '<div class="n43-actions"><button class="btn" type="button" data-dl="xlsx">Descargar Excel (.xlsx)</button><button class="btn ghost" type="button" data-dl="csv">Descargar CSV</button></div>';
      x += '<div class="n43-accounts">' + res.accounts.map(function (a) {
        var fin = a.saldoFin !== undefined ? a.saldoFin : a.saldoCalc, ok = a.saldoFin !== undefined && a.saldoFin === a.saldoCalc;
        return '<div class="n43-acc"><div class="n43-acc-h"><b>' + h(a.titular || 'Cuenta') + '</b><span>' + h(a.banco ? a.banco + ' · ' : '') + 'Entidad ' + h(a.entidad) + ' · Oficina ' + h(a.oficina) + ' · Cuenta ' + h(a.cuenta) + '</span><span>' + (a.ini ? a.ini.es : '?') + ' – ' + (a.fin ? a.fin.es : '?') + ' · modalidad ' + h(a.modalidad) + '</span></div>' +
          '<dl><div><dt>Saldo inicial</dt><dd>' + money(a.saldoIni, a.divisa) + '</dd></div><div><dt>Haber (' + a.haberN + ')</dt><dd class="pos">+' + money(a.haber, a.divisa) + '</dd></div><div><dt>Debe (' + a.debeN + ')</dt><dd class="neg">−' + money(a.debe, a.divisa) + '</dd></div><div><dt>Saldo final</dt><dd>' + money(fin, a.divisa) + (a.saldoFin === undefined ? ' <small>(calculado)</small>' : ok ? ' <small class="pos">cuadra</small>' : ' <small class="neg">no cuadra</small>') + '</dd></div></dl></div>';
      }).join('') + '</div>';
    }
    if (res.issues.length) {
      var lab = { error: 'Error', warn: 'Aviso', info: 'Nota' };
      x += '<h3 class="n43-h">Validación</h3><ul class="n43-issues">' + res.issues.slice(0, 200).map(function (i) { return '<li class="' + i.level + '"><span>' + lab[i.level] + (i.line ? ' · línea ' + i.line : '') + '</span>' + h(i.msg) + '</li>'; }).join('') + '</ul>';
      if (res.issues.length > 200) x += '<p class="note">Y ' + (res.issues.length - 200) + ' incidencias más.</p>';
    } else {
      x += '<h3 class="n43-h">Validación</h3><ul class="n43-issues"><li class="ok"><span>Correcto</span>Estructura, fechas, importes, totales del registro 33, saldo final y recuento del registro 88: todo coincide.</li></ul>';
    }
    if (movs) {
      var LIMIT = 300, shown = 0;
      x += '<h3 class="n43-h">Movimientos</h3><div class="n43-table"><table><thead><tr><th>Fecha</th><th>Valor</th><th>Concepto</th><th class="num">Importe</th><th class="num">Saldo</th></tr></thead><tbody>';
      res.accounts.forEach(function (a) {
        if (res.accounts.length > 1) x += '<tr class="n43-sep"><td colspan="5">' + h(a.id) + (a.titular ? ' · ' + h(a.titular) : '') + '</td></tr>';
        a.movs.forEach(function (m) {
          if (shown++ >= LIMIT) return;
          var desc = m.concepto.length ? m.concepto.join(' · ') : (CONCEPTOS[m.comun] || '');
          x += '<tr><td>' + (m.fOp ? m.fOp.es : '?') + '</td><td>' + (m.fVal ? m.fVal.es : '?') + '</td><td><span class="n43-c">' + h(m.comun) + ' · ' + h(CONCEPTOS[m.comun] || 'Desconocido') + '</span>' + h(desc) + (m.divOrig ? ' <small>(' + (m.impOrig / 100).toFixed(2).replace('.', ',') + ' ' + h(m.divOrig) + ')</small>' : '') + '</td><td class="num ' + (m.importe < 0 ? 'neg' : 'pos') + '">' + money(m.importe, a.divisa) + '</td><td class="num">' + money(m.saldo, a.divisa) + '</td></tr>';
        });
      });
      x += '</tbody></table></div>';
      if (shown > LIMIT) x += '<p class="note">Se muestran los primeros ' + LIMIT + ' de ' + movs + ' movimientos. El Excel los incluye todos.</p>';
    }
    out.innerHTML = x;
    out.hidden = false;
    out.querySelectorAll('[data-dl]').forEach(function (b) {
      b.addEventListener('click', function () {
        var kind = b.getAttribute('data-dl');
        var blob = kind === 'xlsx' ? new Blob([xlsx(current)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }) : new Blob([csv(current)], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fileBase + '.' + kind;
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        track('n43_download', { format: kind, errors: current.errors });
      });
    });
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})(typeof window !== 'undefined' ? window : this);
