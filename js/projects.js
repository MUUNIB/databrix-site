/* =========================================================
   Databrix — portfolio data
   To add a project: copy one block below, change the text,
   and pick a `thumb` style (propex, agri, pos, spend, sentiment,
   car, recs, sac, pulse, planbridge, careslot, invoice, helpdesk,
   shoplift, dinedash, routewatch, quote). Set featured:true to show
   it in the home 3D ring (the first 6 featured projects are used).
   cat: 'ai' | 'web' | 'app' | 'data' | 'growth'
   ========================================================= */
(function () {
  var F = 'font-family="Inter,system-ui,sans-serif"';
  var M = 'font-family="ui-monospace,Menlo,Consolas,monospace"';
  var svg = function (inner) {
    return '<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="372" cy="14" r="92" fill="#fff" opacity=".07"/><circle cx="20" cy="204" r="74" fill="#fff" opacity=".06"/>' +
      inner + '<text x="392" y="195" ' + F + ' font-size="7.5" fill="#fff" opacity=".65" text-anchor="end">Sample data</text></svg>';
  };

  // tiny helpers for the thumbnails: T = text, R = rounded rectangle
  var T = function (x, y, size, weight, fill, str, anchor) {
    return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + str + '</text>';
  };
  var R = function (x, y, w, h, r, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + (extra || '') + '/>';
  };

  var thumbs = {
    pulse: function () {
      var kp = [['Revenue', '$2.4M', '#eff6ff'], ['Margin', '31.8%', '#f0fdf4'], ['Pipeline', '$5.1M', '#fff7ed']], k = '', i;
      for (i = 0; i < 3; i++) {
        k += R(38 + i * 112, 54, 100, 36, 7, kp[i][2]) + T(47 + i * 112, 67, 7, 600, '#64748b', kp[i][0]) + T(47 + i * 112, 83, 13, 800, '#0f172a', kp[i][1]);
      }
      var pts = '38,150 62,138 86,144 110,122 134,128 158,106 182,112 206,92 222,98', rg = ['North', 'South', 'East', 'West'], rw = [80, 62, 44, 30], rc = ['#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd'], rows = '';
      for (i = 0; i < 4; i++) {
        rows += T(246, 121 + i * 14, 7, 600, '#475569', rg[i]) + R(278, 114 + i * 14, rw[i], 8, 4, rc[i]);
      }
      return svg(
        R(24, 22, 352, 156, 12, '#fff', ' opacity=".97"') +
        T(38, 42, 9.5, 800, '#0f172a', 'Sales and finance pulse') +
        R(290, 30, 72, 16, 8, '#eff6ff') + T(326, 41, 7, 700, '#1d4ed8', 'Refreshed 07:00', 'middle') +
        k +
        '<polygon points="' + pts + ' 222,164 38,164" fill="#2563eb" opacity=".14"/>' +
        '<polyline points="' + pts + '" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="38" y1="164" x2="222" y2="164" stroke="#e2e8f0"/><circle cx="222" cy="98" r="3.6" fill="#2563eb"/>' +
        T(246, 108, 7.5, 700, '#0f172a', 'Pipeline by region') + rows);
    },
    planbridge: function () {
      var rows = [['Marketing', '120k', '118k', '-1.7%', 0], ['Operations', '340k', '362k', '+6.5%', 1], ['IT', '210k', '205k', '-2.4%', 0], ['HR', '90k', '91k', '+1.1%', 2]], out = '', i;
      var chipBg = ['#dcfce7', '#fee2e2', '#fef3c7'], chipFg = ['#15803d', '#b91c1c', '#b45309'];
      for (i = 0; i < 4; i++) {
        var y = 70 + i * 26, r = rows[i];
        out += (i % 2 === 0 ? R(32, y, 336, 22, 5, '#f1f5f9') : '') +
          T(42, y + 14, 8, 700, '#0f172a', r[0]) +
          (i === 0 ? R(150, y + 3, 54, 16, 4, '#e0f2fe', ' stroke="#0284c7" stroke-width="1.4"') : '') +
          T(198, y + 14, 8, 600, '#334155', r[1], 'end') + T(268, y + 14, 8, 600, '#334155', r[2], 'end') +
          R(300, y + 4, 56, 14, 7, chipBg[r[4]]) + T(328, y + 14, 7.5, 800, chipFg[r[4]], r[3], 'middle');
      }
      return svg(
        R(22, 22, 356, 158, 12, '#fff', ' opacity=".97"') +
        R(22, 22, 356, 26, 12, '#0f172a') + R(22, 36, 356, 12, 0, '#0f172a') +
        T(36, 39, 8.5, 800, '#fff', 'Budget planning FY26') +
        R(268, 29, 96, 12, 6, '#fff', ' opacity=".16"') + T(316, 37.5, 6.5, 700, '#fff', 'SAP Datasphere model', 'middle') +
        T(42, 62, 6.5, 700, '#94a3b8', 'COST CENTER') + T(198, 62, 6.5, 700, '#94a3b8', 'PLAN', 'end') + T(268, 62, 6.5, 700, '#94a3b8', 'ACTUAL', 'end') + T(328, 62, 6.5, 700, '#94a3b8', 'VARIANCE', 'middle') +
        out);
    },
    careslot: function () {
      var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'], d = '', s = '', i;
      for (i = 0; i < 5; i++) {
        var x = 38 + i * 43, on = i === 2;
        d += R(x, 64, 38, 30, 7, on ? '#059669' : '#f1f5f9') + T(x + 19, 76, 6.5, 600, on ? '#d1fae5' : '#64748b', days[i], 'middle') + T(x + 19, 89, 10, 800, on ? '#fff' : '#0f172a', String(12 + i), 'middle');
      }
      for (i = 0; i < 6; i++) {
        var sx = 38 + (i % 3) * 68, sy = 102 + Math.floor(i / 3) * 22, sel = i === 1;
        s += R(sx, sy, 62, 17, 8.5, sel ? '#059669' : '#ecfdf5') + T(sx + 31, sy + 11.5, 7.5, 700, sel ? '#fff' : '#047857', times[i], 'middle');
      }
      return svg(
        R(26, 22, 232, 158, 12, '#fff', ' opacity=".97"') +
        T(38, 42, 9.5, 800, '#0f172a', 'Book an appointment') + T(38, 54, 7, 400, '#64748b', 'General physician') +
        d + s +
        R(38, 148, 208, 22, 7, '#0f172a') + T(142, 162.5, 8.5, 800, '#fff', 'Confirm booking', 'middle') +
        R(272, 40, 102, 52, 10, '#fff', ' opacity=".18"') + T(284, 58, 7.5, 700, '#fff', 'SMS reminder') + T(284, 72, 6.5, 400, '#fff', 'Your visit is tomorrow') + T(284, 83, 6.5, 400, '#fff', 'at 10:00') +
        R(272, 102, 102, 70, 10, '#fff', ' opacity=".18"') + T(284, 120, 7.5, 700, '#fff', 'Patient portal') +
        R(284, 128, 70, 5, 2.5, '#fff', ' opacity=".55"') + R(284, 140, 54, 5, 2.5, '#fff', ' opacity=".4"') + R(284, 152, 62, 5, 2.5, '#fff', ' opacity=".4"'));
    },
    invoice: function () {
      var lines = '', fields = [['Vendor', 'Acme Supplies'], ['Date', '2026-03-14'], ['Total', '$1,284.00']], f = '', i;
      for (i = 0; i < 3; i++) lines += R(42, 106 + i * 11, [100, 84, 92][i], 5, 2.5, '#e2e8f0');
      for (i = 0; i < 3; i++) {
        var y = 54 + i * 29;
        f += T(228, y, 6.5, 700, '#94a3b8', fields[i][0].toUpperCase()) + T(228, y + 13, 9.5, 800, '#0f172a', fields[i][1]) +
          '<circle cx="354" cy="' + (y + 8) + '" r="7" fill="#dcfce7"/><path d="M350.5 ' + (y + 8) + ' l2.5 2.6 l4.5 -5" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      return svg(
        R(30, 24, 134, 152, 8, '#fff', ' opacity=".97"') +
        T(42, 42, 8, 800, '#0f172a', 'INVOICE') + T(152, 42, 6.5, 600, '#94a3b8', 'No. 0482', 'end') +
        R(42, 50, 110, 15, 4, '#fae8ff') + T(48, 60.5, 7, 700, '#86198f', 'Vendor: Acme Supplies') +
        R(42, 70, 76, 15, 4, '#fae8ff') + T(48, 80.5, 7, 700, '#86198f', 'Date: 2026-03-14') +
        lines +
        R(42, 146, 110, 20, 5, '#f5d0fe') + T(48, 159.5, 8.5, 800, '#701a75', 'Total  $1,284.00') +
        '<path d="M172 100 H204 M196 92 L204 100 L196 108" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>' +
        R(214, 24, 160, 152, 12, '#fff', ' opacity=".97"') +
        T(228, 40, 8, 800, '#701a75', 'Extracted fields') +
        f +
        R(228, 146, 132, 22, 6, '#c026d3') + T(294, 160.5, 8.5, 800, '#fff', 'Approve and export', 'middle'));
    },
    helpdesk: function () {
      return svg(
        R(26, 22, 348, 158, 12, '#fff', ' opacity=".97"') +
        '<circle cx="46" cy="40" r="9" fill="#0891b2"/>' + T(46, 43, 8, 800, '#fff', 'AI', 'middle') +
        T(60, 38, 8.5, 800, '#0f172a', 'Support assistant') + '<circle cx="64" cy="46" r="2.4" fill="#22c55e"/>' + T(70, 48.5, 6.5, 500, '#64748b', 'Online') +
        R(180, 58, 180, 22, 10, '#e0e7ff') + T(190, 72, 7.5, 600, '#312e81', 'How do I change my billing plan?') +
        R(40, 88, 252, 54, 10, '#f1f5f9') +
        T(50, 103, 7.5, 500, '#0f172a', 'Open Settings, then Billing, and pick a new plan.') +
        T(50, 114, 7.5, 500, '#0f172a', 'The change applies from your next cycle.') +
        R(50, 122, 124, 13, 6.5, '#cffafe') + T(112, 131.5, 6.5, 700, '#0e7490', 'Source: Billing help article', 'middle') +
        R(40, 150, 98, 20, 10, '#fff', ' stroke="#0891b2" stroke-width="1.3"') + T(89, 163.5, 7.5, 700, '#0e7490', 'Talk to a person', 'middle') +
        R(148, 150, 214, 20, 10, '#f1f5f9') + T(160, 163.5, 7, 400, '#94a3b8', 'Ask a question&#8230;'));
    },
    shoplift: function () {
      var st = [['Visits', '18.2k', 190, '#b45309'], ['Added to cart', '2.9k', 140, '#d97706'], ['Checkout', '840', 92, '#f59e0b'], ['Purchase', '412', 56, '#fbbf24']], f = '', ch = ['Google Ads', 'Meta Ads', 'SEO'], cc = ['#4285f4', '#1877f2', '#16a34a'], c = '', i;
      for (i = 0; i < 4; i++) {
        var y = 54 + i * 27;
        f += R(38, y, st[i][2], 21, 6, st[i][3]) + T(46, y + 14, 7.5, 700, i === 3 ? '#78350f' : '#fff', st[i][0]) + T(38 + st[i][2] + 8, y + 14, 8, 800, '#78350f', st[i][1]);
      }
      for (i = 0; i < 3; i++) {
        c += R(284, 56 + i * 32, 78, 24, 12, '#fff7ed') + '<circle cx="298" cy="' + (68 + i * 32) + '" r="4" fill="' + cc[i] + '"/>' + T(308, 71 + i * 32, 8, 700, '#7c2d12', ch[i]);
      }
      return svg(
        R(24, 22, 352, 156, 12, '#fff', ' opacity=".97"') + T(38, 42, 9.5, 800, '#0f172a', 'Growth funnel &#183; last 30 days') +
        f + T(284, 50, 7, 700, '#a16207', 'CHANNELS') + c);
    },
    dinedash: function () {
      var it = [['Chicken biryani', 'Rs 950', '#fb923c'], ['Beef burger', 'Rs 780', '#facc15'], ['Garden salad', 'Rs 520', '#4ade80']], l = '', i;
      for (i = 0; i < 3; i++) {
        var y = 54 + i * 27;
        l += '<circle cx="164" cy="' + (y + 9) + '" r="9" fill="' + it[i][2] + '"/>' + T(178, y + 7, 7.5, 700, '#1f2937', it[i][0]) + T(178, y + 18, 7, 600, '#e11d48', it[i][1]);
      }
      return svg(
        R(140, 12, 120, 180, 20, '#1c0a0a') + R(148, 22, 104, 160, 14, '#fff7f5') +
        T(158, 42, 9, 800, '#1f2937', 'Menu') + R(188, 33, 28, 12, 6, '#ffe4e6') + T(202, 41.5, 6.5, 700, '#be123c', 'Pizza', 'middle') + R(220, 33, 24, 12, 6, '#f1f5f9') + T(232, 41.5, 6.5, 700, '#64748b', 'Sides', 'middle') +
        l +
        R(156, 146, 88, 28, 8, '#e11d48') + T(200, 163.5, 8, 800, '#fff', 'View cart (3)', 'middle') +
        R(30, 64, 98, 22, 11, '#fff', ' opacity=".2"') + T(79, 78.5, 8, 700, '#fff', 'Live order status', 'middle') +
        R(30, 98, 98, 22, 11, '#fff', ' opacity=".2"') + T(79, 112.5, 8, 700, '#fff', 'Kitchen screen', 'middle') +
        R(272, 82, 98, 22, 11, '#fff', ' opacity=".2"') + T(321, 96.5, 8, 700, '#fff', 'Rider location', 'middle'));
    },
    routewatch: function () {
      var rd = '', v = '', vs = [['Van 01', 'On time', '#16a34a', 64], ['Van 02', 'Delayed', '#dc2626', 40], ['Van 03', 'On time', '#16a34a', 76]], i;
      for (i = 0; i < 3; i++) {
        rd += '<line x1="24" y1="' + (62 + i * 44) + '" x2="260" y2="' + (62 + i * 44) + '" stroke="#fff" stroke-width="7"/>' +
          '<line x1="' + (62 + i * 62) + '" y1="22" x2="' + (62 + i * 62) + '" y2="178" stroke="#fff" stroke-width="7"/>';
        var y = 56 + i * 32;
        v += '<circle cx="282" cy="' + (y - 2.5) + '" r="3.5" fill="' + vs[i][2] + '"/>' + T(290, y, 8, 700, '#0f172a', vs[i][0]) + T(364, y, 7, 700, vs[i][2], vs[i][1], 'end') +
          R(280, y + 7, 84, 4, 2, '#e2e8f0') + R(280, y + 7, vs[i][3], 4, 2, vs[i][2]);
      }
      return svg(
        R(24, 22, 236, 156, 12, '#e8eef5') + rd +
        '<polyline points="62,150 124,150 124,62 186,62" fill="none" stroke="#2563eb" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="62" cy="150" r="5.5" fill="#16a34a" stroke="#fff" stroke-width="2"/><circle cx="124" cy="106" r="7.5" fill="#2563eb" stroke="#fff" stroke-width="2.5"/><circle cx="186" cy="62" r="5.5" fill="#0f172a" stroke="#fff" stroke-width="2"/>' +
        R(150, 34, 72, 16, 8, '#dc2626') + T(186, 45, 7, 800, '#fff', 'Delay 12 min', 'middle') +
        R(268, 22, 108, 156, 12, '#fff', ' opacity=".97"') + T(280, 42, 8.5, 800, '#0f172a', 'Active routes') + v +
        R(280, 150, 84, 20, 6, '#2563eb') + T(322, 163.5, 7.5, 800, '#fff', 'Daily report', 'middle'));
    },
    quote: function () {
      return svg(
        R(140, 12, 120, 180, 20, '#12082a') + R(148, 22, 104, 160, 14, '#faf5ff') +
        T(160, 74, 44, 800, '#c4b5fd', '&#8220;') +
        R(160, 84, 80, 6, 3, '#ddd6fe') + R(160, 96, 72, 6, 3, '#ddd6fe') + R(160, 108, 46, 6, 3, '#ddd6fe') +
        R(160, 124, 40, 5, 2.5, '#7c3aed') +
        R(158, 146, 40, 22, 8, '#7c3aed') + T(178, 160.5, 8, 800, '#fff', 'New', 'middle') +
        R(204, 146, 40, 22, 8, '#fff', ' stroke="#7c3aed" stroke-width="1.3"') + T(224, 160.5, 8, 800, '#6d28d9', 'Share', 'middle') +
        R(30, 70, 84, 22, 11, '#fff', ' opacity=".2"') + T(72, 84.5, 8, 700, '#fff', 'REST API', 'middle') +
        R(286, 100, 84, 22, 11, '#fff', ' opacity=".2"') + T(328, 114.5, 8, 700, '#fff', 'share_plus', 'middle'));
    },
    propex: function () {
      return svg(
        '<rect x="26" y="28" width="150" height="144" rx="12" fill="#fff" opacity=".96"/>' +
        '<text x="40" y="50" ' + F + ' font-size="10" font-weight="700" fill="#0f172a">Value a property</text>' +
        '<g ' + F + ' font-size="7" fill="#64748b"><text x="40" y="68">City</text><text x="40" y="94">Area</text><text x="40" y="120">Bedrooms</text></g>' +
        '<rect x="40" y="71" width="122" height="15" rx="5" fill="#eef2f7"/><rect x="40" y="97" width="122" height="15" rx="5" fill="#eef2f7"/><rect x="40" y="123" width="122" height="15" rx="5" fill="#eef2f7"/>' +
        '<g ' + F + ' font-size="8" fill="#0f172a" font-weight="600"><text x="46" y="82">Lahore</text><text x="46" y="108">10 Marla</text><text x="46" y="134">4</text></g>' +
        '<rect x="40" y="147" width="122" height="19" rx="6" fill="#0e7490"/><text x="101" y="160" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="700" fill="#fff">Estimate value</text>' +
        '<rect x="196" y="28" width="178" height="144" rx="12" fill="#0b2a3a" opacity=".94"/>' +
        '<text x="210" y="50" ' + F + ' font-size="8.5" fill="#7dd3fc">Estimated market value</text>' +
        '<text x="210" y="78" ' + F + ' font-size="23" font-weight="800" fill="#fff">PKR 3.4 Cr</text>' +
        '<text x="210" y="94" ' + F + ' font-size="8" fill="#94a3b8">Likely range PKR 3.1 to 3.7 Cr</text>' +
        '<polyline points="210,152 236,140 262,144 288,122 314,128 340,104 362,96" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="362" cy="96" r="4.5" fill="#22d3ee"/><line x1="210" y1="160" x2="362" y2="160" stroke="#334155" stroke-width="1"/>');
    },
    agri: function () {
      return svg(
        '<rect x="140" y="12" width="120" height="180" rx="20" fill="#06180f"/><rect x="148" y="22" width="104" height="160" rx="14" fill="#f0fdf4"/>' +
        '<path d="M200 44 C240 62 242 108 200 130 C158 108 160 62 200 44Z" fill="#4ade80"/><path d="M200 50 L200 128" stroke="#166534" stroke-width="2"/>' +
        '<circle cx="188" cy="82" r="5" fill="#a16207" opacity=".85"/><circle cx="212" cy="100" r="4" fill="#a16207" opacity=".85"/><circle cx="196" cy="108" r="3" fill="#a16207" opacity=".85"/>' +
        '<path d="M158 40 v-8 h8 M242 40 v-8 h-8 M158 122 v8 h8 M242 122 v8 h-8" stroke="#16a34a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<rect x="156" y="138" width="88" height="36" rx="8" fill="#fff" stroke="#bbf7d0"/>' +
        '<text x="200" y="153" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="700" fill="#14532d">Brown spot</text>' +
        '<text x="200" y="166" text-anchor="middle" ' + F + ' font-size="7" fill="#16a34a">97% confidence</text>' +
        '<rect x="30" y="64" width="92" height="22" rx="11" fill="#fff" opacity=".18"/><text x="76" y="79" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="700" fill="#fff">EfficientNet-B0</text>' +
        '<rect x="278" y="98" width="86" height="22" rx="11" fill="#fff" opacity=".18"/><text x="321" y="113" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="700" fill="#fff">Flutter app</text>');
    },
    pos: function () {
      var tiles = '', items = [['Screen', '6,500'], ['Battery', '3,200'], ['Port', '1,800'], ['Glass', '2,500'], ['Cover', '900'], ['Tempered', '600']];
      for (var i = 0; i < 6; i++) {
        var x = 42 + (i % 3) * 68, y = 54 + Math.floor(i / 3) * 56;
        tiles += '<rect x="' + x + '" y="' + y + '" width="60" height="48" rx="8" fill="#eef2ff"/>' +
          '<text x="' + (x + 30) + '" y="' + (y + 22) + '" text-anchor="middle" ' + F + ' font-size="8" font-weight="700" fill="#1e1b4b">' + items[i][0] + '</text>' +
          '<text x="' + (x + 30) + '" y="' + (y + 36) + '" text-anchor="middle" ' + F + ' font-size="7.5" fill="#6366f1">Rs ' + items[i][1] + '</text>';
      }
      return svg(
        '<rect x="28" y="22" width="344" height="158" rx="12" fill="#fff" opacity=".97"/><rect x="28" y="22" width="344" height="20" rx="12" fill="#e2e8f0"/><rect x="28" y="34" width="344" height="8" fill="#e2e8f0"/>' +
        '<circle cx="42" cy="32" r="3" fill="#f87171"/><circle cx="52" cy="32" r="3" fill="#fbbf24"/><circle cx="62" cy="32" r="3" fill="#4ade80"/>' +
        tiles +
        '<rect x="252" y="48" width="108" height="122" rx="9" fill="#1e1b4b"/>' +
        '<text x="264" y="66" ' + F + ' font-size="8.5" font-weight="700" fill="#c7d2fe">Current bill</text>' +
        '<g ' + F + ' font-size="7.5" fill="#e0e7ff"><text x="264" y="84">1 × Screen repair</text><text x="264" y="98">1 × Battery</text><text x="264" y="112">1 × Phone cover</text></g>' +
        '<line x1="264" y1="120" x2="348" y2="120" stroke="#4338ca"/><text x="264" y="134" ' + F + ' font-size="9" font-weight="800" fill="#fff">Total  Rs 10,600</text>' +
        '<rect x="264" y="142" width="84" height="20" rx="6" fill="#22d3ee"/><text x="306" y="155.5" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="800" fill="#083344">Charge</text>');
    },
    spend: function () {
      var bars = '', h = [74, 52, 40, 64, 28, 46];
      for (var i = 0; i < 6; i++) {
        bars += '<rect x="' + (214 + i * 24) + '" y="' + (150 - h[i]) + '" width="16" height="' + h[i] + '" rx="4" fill="' + (i === 0 || i === 3 ? '#f59e0b' : '#7c3aed') + '"/>';
      }
      return svg(
        '<rect x="26" y="26" width="348" height="148" rx="12" fill="#fff" opacity=".97"/>' +
        '<text x="42" y="50" ' + F + ' font-size="8.5" fill="#64748b" font-weight="600">Monthly software spend</text>' +
        '<text x="42" y="80" ' + F + ' font-size="26" font-weight="800" fill="#1e1b4b">$4,280</text>' +
        '<rect x="42" y="92" width="118" height="20" rx="10" fill="#dcfce7"/><text x="101" y="105.5" text-anchor="middle" ' + F + ' font-size="8.5" font-weight="700" fill="#15803d">Possible savings $1,140 / mo</text>' +
        '<g ' + F + ' font-size="7.5" fill="#475569"><text x="42" y="132">Design suite · 5 unused seats</text><text x="42" y="146">Video meetings · duplicate tool</text><text x="42" y="160">CRM · smaller plan fits</text></g>' +
        bars + '<line x1="208" y1="150" x2="358" y2="150" stroke="#e2e8f0"/>');
    },
    sentiment: function () {
      return svg(
        '<rect x="28" y="26" width="202" height="148" rx="12" fill="#fff" opacity=".97"/>' +
        '<text x="42" y="48" ' + F + ' font-size="9" font-weight="700" fill="#0f172a">Movie review</text>' +
        '<rect x="42" y="58" width="174" height="7" rx="3.5" fill="#e2e8f0"/><rect x="42" y="72" width="150" height="7" rx="3.5" fill="#e2e8f0"/><rect x="42" y="86" width="164" height="7" rx="3.5" fill="#e2e8f0"/><rect x="42" y="100" width="96" height="7" rx="3.5" fill="#e2e8f0"/>' +
        '<rect x="42" y="124" width="174" height="30" rx="8" fill="#ec4899"/><text x="129" y="143" text-anchor="middle" ' + F + ' font-size="10" font-weight="800" fill="#fff">Analyze</text>' +
        '<path d="M258 128 A 54 54 0 0 1 366 128" stroke="#fff" stroke-opacity=".28" stroke-width="13" fill="none" stroke-linecap="round"/>' +
        '<path d="M258 128 A 54 54 0 0 1 345 90" stroke="#4ade80" stroke-width="13" fill="none" stroke-linecap="round"/>' +
        '<text x="312" y="122" text-anchor="middle" ' + F + ' font-size="15" font-weight="800" fill="#fff">Positive</text>' +
        '<rect x="248" y="142" width="64" height="18" rx="9" fill="#fff" opacity=".2"/><text x="280" y="154.5" text-anchor="middle" ' + F + ' font-size="7.5" font-weight="700" fill="#fff">Logistic Reg.</text>' +
        '<rect x="318" y="142" width="58" height="18" rx="9" fill="#fff" opacity=".2"/><text x="347" y="154.5" text-anchor="middle" ' + F + ' font-size="7.5" font-weight="700" fill="#fff">Naive Bayes</text>');
    },
    car: function () {
      var dots = '', pts = [[246, 140], [262, 126], [272, 132], [288, 112], [300, 118], [316, 98], [328, 104], [344, 82], [356, 90], [276, 120], [306, 108], [334, 92]];
      for (var i = 0; i < pts.length; i++) dots += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="3.4" fill="#fff" opacity=".9"/>';
      return svg(
        '<rect x="26" y="26" width="204" height="148" rx="12" fill="#0f172a" opacity=".95"/>' +
        '<circle cx="42" cy="40" r="3" fill="#f87171"/><circle cx="52" cy="40" r="3" fill="#fbbf24"/><circle cx="62" cy="40" r="3" fill="#4ade80"/>' +
        '<g ' + M + ' font-size="8.5"><text x="40" y="66" fill="#38bdf8">POST /predict</text>' +
        '<text x="40" y="84" fill="#cbd5e1">{ "make": "toyota",</text><text x="40" y="98" fill="#cbd5e1">  "year": 2018,</text><text x="40" y="112" fill="#cbd5e1">  "mileage": 62000 }</text>' +
        '<text x="40" y="134" fill="#4ade80">→ 200 OK</text><text x="40" y="150" fill="#fde68a">{ "price": 18450 }</text></g>' +
        '<rect x="244" y="26" width="130" height="148" rx="12" fill="#fff" opacity=".14"/>' +
        '<text x="256" y="46" ' + F + ' font-size="8.5" font-weight="700" fill="#fff">Random Forest</text>' +
        '<line x1="256" y1="152" x2="362" y2="152" stroke="#fff" opacity=".4"/><line x1="256" y1="152" x2="256" y2="58" stroke="#fff" opacity=".4"/>' +
        '<line x1="256" y1="148" x2="360" y2="78" stroke="#fde68a" stroke-width="2" stroke-dasharray="4 3"/>' + dots);
    },
    recs: function () {
      var cards = '', cols = ['#fda4af', '#c4b5fd', '#fcd34d', '#67e8f9'];
      for (var i = 0; i < 4; i++) {
        var x = 30 + i * 86;
        cards += '<rect x="' + x + '" y="70" width="76" height="96" rx="10" fill="#fff" opacity=".97"/>' +
          '<rect x="' + (x + 8) + '" y="78" width="60" height="44" rx="7" fill="' + cols[i] + '"/>' +
          '<circle cx="' + (x + 38) + '" cy="100" r="11" fill="#fff" opacity=".55"/>' +
          '<rect x="' + (x + 8) + '" y="130" width="46" height="6" rx="3" fill="#cbd5e1"/><rect x="' + (x + 8) + '" y="142" width="30" height="6" rx="3" fill="#e2e8f0"/>' +
          '<text x="' + (x + 8) + '" y="160" ' + F + ' font-size="8" font-weight="800" fill="#be185d">★ ★ ★ ★</text>';
      }
      return svg(
        '<text x="30" y="40" ' + F + ' font-size="13" font-weight="800" fill="#fff">Recommended for you</text>' +
        '<text x="30" y="56" ' + F + ' font-size="8.5" fill="#fff" opacity=".8">Scikit-learn recommendation engine</text>' + cards);
    },
    sac: function () {
      var bars = '', h = [34, 52, 42, 66, 50, 76, 60];
      for (var i = 0; i < 7; i++) bars += '<rect x="' + (44 + i * 22) + '" y="' + (150 - h[i]) + '" width="14" height="' + h[i] + '" rx="3" fill="' + (i === 5 ? '#14b8a6' : '#0e7490') + '"/>';
      return svg(
        '<rect x="22" y="22" width="356" height="158" rx="12" fill="#fff" opacity=".97"/><rect x="22" y="22" width="356" height="24" rx="12" fill="#0f172a"/><rect x="22" y="34" width="356" height="12" fill="#0f172a"/>' +
        '<text x="36" y="38" ' + F + ' font-size="8.5" font-weight="700" fill="#fff">Executive dashboard</text>' +
        '<rect x="34" y="56" width="62" height="30" rx="6" fill="#ecfeff"/><rect x="104" y="56" width="62" height="30" rx="6" fill="#f0fdf4"/><rect x="174" y="56" width="62" height="30" rx="6" fill="#fff7ed"/>' +
        '<g ' + F + ' font-size="6.5" fill="#64748b"><text x="40" y="66">Revenue</text><text x="110" y="66">Margin</text><text x="180" y="66">Variance</text></g>' +
        '<g ' + F + ' font-size="11" font-weight="800" fill="#0f172a"><text x="40" y="80">+12%</text><text x="110" y="80">38%</text><text x="180" y="80">-2.1%</text></g>' +
        bars + '<line x1="36" y1="150" x2="206" y2="150" stroke="#e2e8f0"/>' +
        '<circle cx="306" cy="98" r="36" fill="none" stroke="#e2e8f0" stroke-width="14"/>' +
        '<circle cx="306" cy="98" r="36" fill="none" stroke="#0e7490" stroke-width="14" stroke-dasharray="120 226" transform="rotate(-90 306 98)"/>' +
        '<circle cx="306" cy="98" r="36" fill="none" stroke="#14b8a6" stroke-width="14" stroke-dasharray="52 226" stroke-dashoffset="-124" transform="rotate(-90 306 98)"/>' +
        '<text x="306" y="102" text-anchor="middle" ' + F + ' font-size="11" font-weight="800" fill="#0f172a">130+</text>' +
        '<text x="306" y="146" text-anchor="middle" ' + F + ' font-size="7" fill="#64748b">dashboards modelled</text>');
    }
  };

  var CATS = { ai: 'AI/ML', web: 'Web', app: 'Apps', data: 'Data & BI', growth: 'Digital Marketing' };

  window.DATABRIX_PROJECTS = [
    {
      id: 'propex-ai', title: 'Propex AI', cat: 'ai', thumb: 'propex', grad: ['#0e7490', '#0b3b53'], featured: true,
      badge: 'XGBoost · R² 0.87',
      summary: 'AI valuation platform that estimates property prices with an XGBoost regression model, delivered through a React web app.',
      highlight: 'R² of 0.87 on price prediction',
      points: ['XGBoost regression model for property valuation (R² 0.87)', 'Machine-learning inference service that returns estimates to the web app', 'React interface for entering a property and reading its estimate', 'PostgreSQL database with Node.js API and user authentication'],
      tags: ['Python', 'XGBoost', 'React', 'Node.js', 'PostgreSQL']
    },
    {
      id: 'sac-dashboards', title: 'Enterprise SAC Dashboards', cat: 'data', thumb: 'sac', grad: ['#0f766e', '#134e4a'], featured: true,
      badge: '130+ dashboards',
      summary: 'Data models behind about 130 interactive SAP Analytics Cloud dashboards for a major corporate client.',
      highlight: 'About 130 interactive dashboards',
      points: ['Data models built in SAP Datasphere and SAP HANA', 'SQL transformations that feed interactive SAP Analytics Cloud stories', 'Built while working at TallyMarks Consulting for a major corporate client'],
      tags: ['SAP Analytics Cloud', 'SAP Datasphere', 'SAP HANA', 'SQL']
    },
    {
      id: 'spendwise-ai', title: 'SpendWise AI', cat: 'web', thumb: 'spend', grad: ['#6d28d9', '#312e81'], featured: true,
      badge: 'Live on the web', live: 'https://spendwise-ai-mu.vercel.app',
      summary: "SaaS audit tool that reviews a company's software subscriptions and recommends where to cut costs.",
      highlight: 'AI-powered cost recommendations',
      points: ['AI review of software subscriptions powered by the Anthropic API', 'Recommendations on where to cut software spend', 'Next.js and TypeScript web app', 'PocketBase backend for stored data'],
      tags: ['Next.js', 'TypeScript', 'Anthropic API', 'PocketBase']
    },
    {
      id: 'helpdesk-copilot', title: 'HelpDesk Copilot', cat: 'ai', thumb: 'helpdesk', grad: ['#0891b2', '#312e81'], featured: true,
      badge: 'AI assistant',
      summary: 'Support assistant that answers customer questions from your own help articles and policies, cites its sources, and hands off to a person when unsure.',
      highlight: 'Answers with sources, or hands off to a person',
      points: ['Search over your help center, policies and past tickets', 'Answers that link the source they came from', 'Hand-off to a human agent with the full conversation', 'Chat widget for your website'],
      tags: ['Python', 'LLMs', 'Vector search', 'Next.js']
    },
    {
      id: 'agriguard', title: 'Agriguard', cat: 'ai', thumb: 'agri', grad: ['#15803d', '#14532d'],
      badge: 'Computer vision',
      summary: 'Flutter app that sends rice leaf photos to an EfficientNet-B0 model for disease classification.',
      highlight: 'Disease classification from a leaf photo',
      points: ['EfficientNet-B0 classifier trained in PyTorch', 'Flask inference API', 'Flutter mobile app for capturing leaves and reading results', 'Supabase backend for app data'],
      tags: ['Python', 'PyTorch', 'Flask', 'Flutter', 'Supabase']
    },
    {
      id: 'shoplift', title: 'ShopLift', cat: 'growth', thumb: 'shoplift', grad: ['#d97706', '#78350f'], featured: true,
      badge: 'Ads + SEO funnel',
      summary: 'Fast storefront paired with a measured growth funnel: technical SEO, Google and Meta ad campaigns, and conversion tracking on every step.',
      highlight: 'Ads, SEO and tracking in one funnel',
      points: ['Storefront tuned for page speed and search', 'Google and Meta ad campaigns with clear budgets and targets', 'Conversion tracking from first visit to purchase', 'Monthly funnel report with the next experiments to run'],
      tags: ['Next.js', 'GA4', 'Google Ads', 'Meta Ads', 'SEO']
    },
    {
      id: 'mobile-repair-pos', title: 'Mobile Repair POS', cat: 'app', thumb: 'pos', grad: ['#4338ca', '#1e1b4b'], featured: true,
      badge: 'Works offline',
      summary: 'Offline-first point-of-sale and inventory system for a mobile repair business, built for busy counters.',
      highlight: 'Keeps billing even when the internet drops',
      points: ['Fast checkout for real-time billing at a busy counter', 'Inventory tracking for parts, accessories and devices', 'Business analytics on daily sales', 'Offline-first SQLite storage with cloud sync and sign-in through PocketBase'],
      tags: ['Flutter', 'Dart', 'SQLite', 'PocketBase']
    },
    {
      id: 'car-price-api', title: 'Car Price Prediction API', cat: 'ai', thumb: 'car', grad: ['#c2410c', '#7c2d12'],
      badge: 'Real-time API',
      summary: 'Real-time car price prediction API using a Random Forest model, served with FastAPI and explored in a Streamlit dashboard.',
      highlight: 'Instant predictions over a REST API',
      points: ['Random Forest model for car price prediction', 'FastAPI service with Pydantic request validation', 'Streamlit dashboard for trying predictions'],
      tags: ['Python', 'Random Forest', 'FastAPI', 'Pydantic', 'Streamlit']
    },
    {
      id: 'pulse-analytics', title: 'Pulse Analytics', cat: 'data', thumb: 'pulse', grad: ['#1d4ed8', '#172554'],
      badge: 'BI dashboard',
      summary: 'One sales and finance dashboard fed by ERP and CRM data. Revenue, margins and pipeline in one place, refreshed every morning.',
      highlight: 'One dashboard, refreshed every morning',
      points: ['Pipelines that load ERP and CRM data into a cloud warehouse', 'Shared definitions for revenue, margin and pipeline', 'Interactive dashboard with drill-down by region and product', 'Scheduled refresh and email snapshots for managers'],
      tags: ['Power BI', 'SQL', 'BigQuery']
    },
    {
      id: 'planbridge', title: 'PlanBridge', cat: 'data', thumb: 'planbridge', grad: ['#0369a1', '#0c2d48'],
      badge: 'SAP planning',
      summary: 'Budget planning and variance reporting in SAP Analytics Cloud, built on governed data models in SAP Datasphere.',
      highlight: 'Plan, actuals and variance in one place',
      points: ['Data models in SAP Datasphere over actuals from the ERP', 'Planning stories for budget entry by cost center', 'Actual versus plan variance reports', 'Role-based access for department heads and finance'],
      tags: ['SAP Datasphere', 'SAP Analytics Cloud', 'SQL']
    },
    {
      id: 'careslot', title: 'CareSlot', cat: 'web', thumb: 'careslot', grad: ['#059669', '#064e3b'],
      badge: 'Healthcare SaaS',
      summary: 'Online booking and a patient portal for clinics. Patients pick a doctor and a free slot, get reminders, and see their visit history.',
      highlight: 'Booking, reminders and a patient portal',
      points: ['Live doctor schedules with slot booking', 'SMS and email reminders before each visit', 'Patient portal with visit history and documents', 'Front-desk dashboard for managing the day'],
      tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Twilio']
    },
    {
      id: 'invoicelens', title: 'InvoiceLens', cat: 'ai', thumb: 'invoice', grad: ['#c026d3', '#581c87'],
      badge: 'Document AI',
      summary: 'Reads invoices and receipts, pulls out the vendor, dates, line items and totals, and sends them to accounting for approval.',
      highlight: 'From scanned invoice to approved entry',
      points: ['OCR and a language model that read scanned and digital invoices', 'Field extraction for vendor, dates, line items and totals', 'Review screen where staff confirm or correct each field', 'Export to the accounting system after approval'],
      tags: ['Python', 'OCR', 'LLMs', 'FastAPI']
    },
    {
      id: 'dinedash', title: 'DineDash', cat: 'app', thumb: 'dinedash', grad: ['#e11d48', '#7f1d1d'],
      badge: 'Food ordering',
      summary: 'Restaurant ordering app with menu browsing, cart and checkout, and live order status from the kitchen to the door.',
      highlight: 'From menu to doorstep, live',
      points: ['Menu with categories, add-ons and search', 'Cart, checkout and saved addresses', 'Live order status and rider location', 'Kitchen screen for incoming orders'],
      tags: ['Flutter', 'Firebase', 'Google Maps']
    },
    {
      id: 'routewatch', title: 'RouteWatch', cat: 'web', thumb: 'routewatch', grad: ['#334155', '#020617'],
      badge: 'Live tracking',
      summary: 'Live fleet tracking for delivery teams. Vehicles on a map, progress on every route, and delays flagged as they happen.',
      highlight: 'Every vehicle and delay on one live map',
      points: ['Live vehicle positions on a map', 'Route progress and arrival estimates', 'Delay alerts for dispatchers', 'Daily delivery reports'],
      tags: ['React', 'Node.js', 'WebSockets', 'Maps API']
    },
    {
      id: 'sentiment-ai', title: 'SentimentAI', cat: 'ai', thumb: 'sentiment', grad: ['#be185d', '#7c2d12'],
      badge: 'NLP',
      summary: 'Movie review sentiment analyzer that classifies reviews as positive or negative, with a Flutter front end.',
      highlight: 'Two classifiers, one clean app',
      points: ['Text preprocessing and TF-IDF features for IMDB reviews', 'Logistic Regression and Multinomial Naive Bayes classifiers', 'Flask API for real-time predictions', 'Flutter app for entering reviews and reading results'],
      tags: ['Python', 'scikit-learn', 'Flask', 'Flutter']
    },
    {
      id: 'ecommerce-recommender', title: 'E-commerce Recommendation Engine', cat: 'ai', thumb: 'recs', grad: ['#be123c', '#4c1d95'],
      badge: 'Recommender system',
      summary: 'Product recommendation engine for e-commerce, built with Scikit-learn.',
      highlight: 'Personalised product suggestions',
      points: ['Recommendation engine built with Scikit-learn', 'Suggests relevant products to each shopper'],
      tags: ['Python', 'scikit-learn']
    },
    {
      id: 'random-quote', title: 'Random Quote Generator', cat: 'app', thumb: 'quote', grad: ['#7c3aed', '#2e1065'],
      badge: 'Flutter app',
      summary: 'Flutter app that fetches a fresh quote from an online API on every tap and lets people share it.',
      highlight: 'A new quote on every tap',
      points: ['Quotes fetched over HTTP and parsed from JSON', 'One tap for a new random quote', 'Native share sheet through share_plus'],
      tags: ['Flutter', 'Dart', 'REST API']
    }
  ];

  window.DATABRIX_CATS = CATS;
  window.DATABRIX_THUMBS = thumbs;
})();
