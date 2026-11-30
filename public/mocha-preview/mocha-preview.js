/* Mocha · Preview section. Live search bar: the waveform runs, the bar types each step of the
   interview, and the matching part of the review lights up. The dot globe behind the bar
   is redrawn live: it sways, flickers, scans and sheds loose pixels. No dependencies.
   Without JavaScript, with reduced motion, or off screen, the section shows its static state. */
(function () {
  var STEPS = [
    { text: 'Tell me about a time you influenced\u2026', hold: 3400 },
    { text: 'we ended up aligning the team', hold: 4400 },
    { text: 'Who disagreed?', hold: 3400 },
    { text: '6.9 overall · Ownership 5.4', hold: 3800 }
  ];
  var STATIC_STEP = 1;

  function init(root) {
    var live = root.querySelector('.mpv-live');
    var groups = Array.prototype.slice.call(root.querySelectorAll('.mpv-g'));
    if (!live || !groups.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var step = -1, holdTimer = null, typeTimer = null, running = false;
    var flicker = makeOrb(root);
    root.mpvOrbSeek = function (t) { if (flicker) { flicker.stop(); flicker.seek(t); } };

    function type(text) {
      clearInterval(typeTimer);
      var n = 0, speed = Math.max(18, Math.round(900 / text.length));
      live.textContent = '';
      live.classList.add('mpv-typing');
      typeTimer = setInterval(function () {
        n += 1;
        live.textContent = text.slice(0, n);
        if (n >= text.length) { clearInterval(typeTimer); live.classList.remove('mpv-typing'); }
      }, speed);
    }
    function show(k) {
      step = k;
      groups.forEach(function (g) { g.classList.toggle('is-active', Number(g.getAttribute('data-step')) === k); });
      type(STEPS[k].text);
      clearTimeout(holdTimer);
      holdTimer = setTimeout(function () { show((step + 1) % STEPS.length); }, STEPS[k].hold);
    }
    function start() {
      if (running) return;
      running = true;
      root.classList.add('mpv-on');
      if (flicker) flicker.start();
      show(step < 0 ? 0 : step);
    }
    function stop() {
      if (!running) return;
      running = false;
      clearTimeout(holdTimer); clearInterval(typeTimer);
      root.classList.remove('mpv-on');
      if (flicker) flicker.stop();       // keeps its last frame; it resumes on return
      groups.forEach(function (g) { g.classList.remove('is-active'); });
      live.classList.remove('mpv-typing');
      live.textContent = STEPS[STATIC_STEP].text;
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.25 }).observe(root);
    } else {
      start();
    }
  }

  /* ---------- live orb ----------
     Redraws the dot globe on a canvas so it can move. Every dot and ring of
     assets/mocha-sphere.svg is redrawn in place; then the globe sways like a slowly turning
     planet, pieces flicker between dot, ring, pixel and off, a band of light scans through,
     and loose pixels drift off the rim. The static SVG stays underneath as the fallback. */
  var ORB = {
    cobalt: '#0031EF',
    centre: [319, 319], radius: 292,          // in the SVG's 637 x 633 units
    sway: 0.16, swayPeriod: 16,               // radians, seconds
    flicker: 2.4,                             // flicker events per piece per minute (sky x1.8)
    scanPeriod: 7.5,                          // seconds between light scans
    particles: 60,                            // loose pixels around the rim
    // Every piece of the SVG: x*10, y*10 (3 chars base 36), r*100 (2 chars), type 0 dot / 1 ring / 2 fine ring
    data:
      '2x50cj7902gk0ey7002q40ey72025l0f16m02800f27202at0f36902jo0f06l02mw0f37d01wv0id7g02te0id7n01zn0ic6k022h0ic6v0' +
      '25h0ic6v027v0ic7002as0ic6g02gm0ic6n02jo0ic6e02mv0ic6u02q40ie6l01mh0j64y01wr0lj7401zj0lj6k022e0li6j02ar0ll6k0' +
      '2gm0lj6e02jo0lj6g02mx0lj6h02q50lm6q02ta0lk7a02580lj5r027s0lk6a02zr0lp6z035t0ln6e03850lo6m02530oy7l02gi0ox7h0' +
      '2mt0ox7401ny0p37a01qy0p26s01tu0p17801wm0p06r01zi0oy6q022c0p57102ah0p47f02do0p37j02jo0p07102pg0p16002wx0p47l0' +
      '32t0p37503610ov5f03860p26g03ax0oz7301nu0sr6t01ra0sp6x01ug0so6d01xl0sp7b020r0sp73022a0sj5x02un0sk6l02x50sj4g0' +
      '2zr0sm6n032r0sn6303b10sl6m03e00so6z024e0so4v02w60sh5q03880sn4q01ep0vt6n01r20vx6s01tl0vr70020l0vv6w02480vp630' +
      '2a20vt6m02dk0vr7002py0vq7902tn0vt6c02zd0vp5n038c0vs6b03b80vq6f03jw0vt6j03mf0vt6p03pi0vs7d01kl0vt5b01nw0vx650' +
      '1xm0vw6b022d0vq5002730vt5w02js0vu5j03e80vu6101v30w85503x80x76u018a0z17n01bg0z35z01ek0z06401hn0z26901ks0z87c0' +
      '1xi0z776020k0z770026r0z56x02ir0yz5q02mv0yz6w02xm0z36n032e0z268038i0z36703by0z06f03pj0z27e01np0z651022l0yq3x0' +
      '1oa0z54w040v10r7d015712k7m01en12h6n02mt12h6p02x112j6w03bt12h6s03hy12j7f01b812k6n01x512l6e02a31224g02da12m700' +
      '2q712j6w030o12k6d032y12f4d01zw12m5f029o12h4f032a12m5q02a812w4f02q215n6y03br15m7203pq15l7a03sg15j7k03vn15h7i0' +
      '11z15o6w015i15k5k01nl15r6z01x115t7m02dh15f5i02fy15s6w02jo15o6j02ts15q6q02wv1544k030f15o73032p1544i038a15p6m0' +
      '3ei15p6t03m415o6z02ct15x5f02wg15o4i02xa15o4l032815o5r033415j4l02wv1684i03yr18j8d044c1816z020c18o76026x18n780' +
      '3bq18p6v03me18n7502da18q6w02jo18q6v02x118r6103er18p6a043i18b6l018v1bn7u01km1bk6d01x91bn6x02ge1bn7c02t11bl760' +
      '2x31bl6i030l1bk6y035r1bn6c038h1bn6v03f11bm6n03sj1bn7404221bm7c01ej1bq6401hh1bj4v03m21bu5a03bl1c25500o81eo9o0' +
      '0vg1ep7d01531ep7c01ba1ep7k01hc1eq6w01nj1eq7d020k1ep7i026s1ep6v02d61en6u02ux1ep8l032p1ep6s038j1ep6m03pw1ep770' +
      '3yv1eo7x011x1ea4301qc1ep55011k1ew44012c1ep4301r21ep5002yy1ep5801xb1hn7r03hf1gs4600si1hq78011r1hu6x01e81hs6o0' +
      '1ha1hs6j01k81hq7u023z1hn6v02mm1ho7903bl1hp7503ev1hr6n03iv1hq6w03px1hp6b03sw1hr7p03vs1hq85042b1hp77045b1hr7g0' +
      '0y61hs60014s1hk4l03881hv5d014z1i64k00lb1kna600v81ko7k03sr1kl7203vs1kl6w041z1kn7p04511kl7900y91kp7601591ko5s0' +
      '1ay1kp6v01e81ko6i01h71ko5z01jz1ko5m01nf1kp6h01q61kn5p01t81km6f01w41km6e024a1km6l027d1kn6502a51kn6e02de1kp620' +
      '2po1kq7o03h31ko6p03k61km7403mw1km6m03q01km6n04a41km6a01yv1nm6o021n1nn6f02a81np6z00pf1ns7g00v61nq6k00y71nr6e0' +
      '11p1np6i015d1nn5m018m1np6b01ec1no6c01h41np6d01k31np6f01pt1np6t01t21no6k01w31np6m024j1nq5u027h1np6t02dd1np680' +
      '3h01nq6o03k51np6603my1nq6o03q21no6q03sv1np6v03w01nq6n04ep1qg9z00j01ql9v02de1qi7i032p1qd6r04au1qk7q00ph1qn6o0' +
      '0sg1qn6j00v91qn6w00y81qm6i011p1qo6601b01ql6501e91qk6i01h41qm6i01k01qk6f01n81ql6p01px1qk6m01t21qk6d01w11qk6i0' +
      '1yu1qi6l021n1ql6o024k1qi5x027i1qk6t03my1ql6i03q01qn6n03sw1qm6n03vx1ql7b03ys1qn7g041x1qm7i044t1qm7r047z1qm7b0' +
      '18x1qn5b017w1qn5b011p1tg7801571tk7a01871th6t01az1ti7501e91ti6s01h31th6t01jz1tg7201n61tj6p01px1tf7501w11th730' +
      '1yu1tj6z021l1th6n024k1tf72027h1th73032q1te7b035n1td6z03sr1tj7a03yr1tg7t00y81ti6e01sz1tj6i00mm1wo8301891wn7k0' +
      '21m1wm7c024j1wn7p02zw1wk88035q1wj7103yq1wn7e00v81wn7c00y71wl6w01531wl6b01b01wq7z01n51wo7901py1wm7101t01wm6r0' +
      '1w01wm6u01ys1wo7d032o1wk7603vu1wq7200g91zf9z02zv1zj8i00mm1zm8200pg1zm7y00sh1zm7m00v91zm7c00y71zl7601pu1zr7w0' +
      '1sx1zq7d01vx1zp7901ys1zq7u032q1zl77035p1zo7703yn1zr8i011g1zm6v015h1zq7c03bg1zo6s03e61zp71047t22l8i00mn22n8c0' +
      '0ph22m7g00sh22j7700v922l7f00y722l7k011922n7202zu22l77032n22l6g035p22l6e038j22l6x03bh22n7003h622n7303e822q6u0' +
      '0ph25m7s00v925n7c01h925h6e01k025g6q02dk25i7102pq25h7202zr25j75032p25j6v035q25n6s038l25n6i03bi25k7n03jn25n7u0' +
      '3mr25l7703ps25l6w03sr25j6801pt28a7p01sz28b7l01vx2898001b328a6101e92896h01h728c6l01k228c6902ae2896p02dj28e7p0' +
      '2pm2886602zt28b6m032s28e6l035q28c6q03vu28b7c00pi2us7i00sf2ut6j01862un5h01b52un5s01e52uq6201h52un5j01k02uq5q0' +
      '1n12uq6501pv2un5p01sw2uo5o01vv2up6601yr2un5i021o2un5c024k2uq5z027k2uo5r02ad2us6002df2us5v02ge2us5c02ja2uu5e0' +
      '2md2ur6702p92uq5q02s52us5q02x22uy6u03002uw70032s2uy6z035q2ux75038l2uv7q047u2uu6t04an2ut6i04dh2uv7502um2uw5x0' +
      '18a2x47f01jz2x18a01b52wz6601e62x06601pv2x36w01st2x36c01vw2x06a01yt2x16d021m2x16l024i2x26k027o2x27202ae2x4770' +
      '2df2x56w02gg2x56w02jd2x86p02pa2xb7u02me2xa6r01642xn6p00gf2zva201152zq85018b2zl7801b72zl6s01sx2zu8w01vx2zt8q0' +
      '21n2zs8a02ai2zo8102df2zr7t02gf2zu7z01n532d77013c32f7a015x32i6r01jz32f7d01yw32i7a021q32i7e03k732i7k03w232n7s0' +
      '3yx32j7w00y532j6q011432l7a01px32j6g01sx32j6d01vx32i6i027o32n7e03n132k6v03q232o7100sd35m9f00v535m8t00y535n8k0' +
      '11335n7m01h635o8301k035m8301n635o7p01sv35r8801vy35p8p021l35q8w024j35r9003sy35m8e044t35o8e047u35o8901ps35q8d0' +
      '1yt35p8i03k835m7903n135n7f03q435p7903w535o7h03yz35q7s041y35o7b00j738kan04eb38jag00sc38m7x00v938m7z00y438m830' +
      '1h438j7h01k038l7s01n438o7t02sb38l7o02wz38m6u030438k7o03hg38j6w03kc38j7b03n338k7e03t138m8003w538m7i03yx38n7g0' +
      '44v38n8h047u38m8g00ih3am6200se3bi8a018o3bk8802pg3bi7403eb3bi7a03hi3bj7o03t33bj8a03w43bi7y03yz3bj7z047w3bh890' +
      '1h43bm7d01k03bm7o02se3bj7a02x13bk6w03063bl8003kc3bh6y03n53bj6z00lm3eea0038p3ec8204dd3dt5x00sc3ei8j015v3ed7s0' +
      '18l3eg7m01bf3eg7702mg3eh6t02pf3ed6t02sa3ef6x02uv3ef7502x23ei8a03bo3ec6v03eg3ee6z03hk3eh7003kb3eg7503n63eg7s0' +
      '3q33ei8303t23ef7v03w53ei7q03yy3eh8000sf3hg8201353hf8g015z3hi7i018j3ht8a02gh3hh7602jf3hg7m02mg3hh7102pg3hk6y0' +
      '2sd3hj7e02x53hj7t03083hi87032z3hf7f035w3hj6j038q3hh6w03br3hi7303eg3hg7p03hh3hg7o03kd3hi7203t23hk8h03w53hl8d0' +
      '3yy3hi8e02uz3hi6001113ki8b03yx3kj8l01383kj85015w3kk7s02df3km7r02gh3km7t02jg3kk7h02mf3ko7a02pd3km7k02s93ko7t0' +
      '2v23ki7702xf3kn7c032z3kn7g038t3km7q03bm3kl7r03eh3kk7o03hg3kn7l03k93kk7m03n13kl7s03q23kk85018l3km6i030d3kq7i0' +
      '35y3ko7b00py3n78p045p3nca200v53nj9003w03nh8p00y33nj8e01133ni83013d3nj6o02ac3ni7l02dh3nj6u02gh3nl7502jg3nl750' +
      '2mf3nl7d02pb3nl7502sa3nj7l02xh3nn73030d3nm70032z3nl7b035x3nl76038s3nl7f03bp3nj7g03hf3nj8503k93ni7r03q33nk7r0' +
      '3sy3nk8c01su3qg7t01vy3qg7z027l3qe7i02ac3qg7j02df3qg7t02gh3qg7t02mf3qj8502s83qk7z02v23qk7y03ef3qj8003hg3qj7z0' +
      '3k93qg8203pz3qf8903sx3qh8r02jg3qk7o02pb3qk7l02xh3ql7t030f3qm7p03303qk7i035v3qk77038r3qk7o03bn3qj7p01n13t8820' +
      '1vx3t87u01yw3ta8a021m3t880024i3t87p02dh3ta7o01pn3td7l01su3tb7d027l3ta7k02ae3tb7l02gh3td7y02jg3te8202me3td7q0' +
      '2p93td7e02s73te7t02uy3td7h02xk3te78030f3tf7s032z3tf7e035x3tf78038r3td8303bm3te8203ef3te7x03hf3td8303k73td870' +
      '40v3vg6j015s3wj8t01jy3wb7802ux3wg8903k83we8o01n63wb6r01pp3we7q01sw3wf7l01vz3we7h01yv3wf7n021o3we7h024k3wg7f0' +
      '27m3wf7r02ae3we7o02dh3we7w02gh3wf7u02jg3wf8102mc3wf8102p83wf7g02s73wg7t030e3wf8203303wf7u035w3wg7l038r3wi870' +
      '3bn3wf8103ed3wf8903hf3wh8l03y13yd6y011s3zjag01e43zg8e01h53zb7m01k03zd7p01n63ze7l01pq3zd7v01sv3zd7q01vx3zd880' +
      '1yx3zb7h021r3zc7s024j3zd86027l3zc7z02ag3zd7p02dg3ze8202gf3zd8c02jf3zd8502mb3zd7v02s53ze8502uy3zc7l02xl3zc870' +
      '30f3ze7z03323zd7x03bm3ze8f03ef3zd8g02pa3zf7c035z3zg7r01h44278q01n64248f01t04287r01yw4268m021n4248o027l4278c0' +
      '2ah4268a02dh4268b02je4268702p44278602uw4267s03bj4258x02gg4298402mb4298902xn4287j030g4297a03344297q01n74578g0' +
      '21p4577t024l4578702gg4598802jb4587w02ma4588302s24578502xl4587z03mw45za401q045a88027k45a8402p445a7v030g45b800' +
      '33645a8301e9493a101t04888n01w04898f01yu4888d021n4888b024k48a7y027l48b8702ag4888f02gf4898c02jc4888h02m948a850' +
      '2p348a8102uv48b8f033448a8x01k84c3a801t24bb8g021n4bb8i027n4bb8a02gc4ba8r02j94bd8c02m64bc8a02p24bc8h03bm4dq7i0' +
      '21m4eh8x02ag4eh8k02m64ej9203304gn7901qa4ge5u02ur4i59p021y4jl6n011p2bd7801572bh7a01872be6t01az2bf7501e92bf6s0' +
      '1h32be6t01jz2bd7201n62bg6p01px2bc7501w12be7301yu2bg6z021l2be6n024k2bc72027h2be73032q2bb7b035n2ba6z03sr2bg7a0' +
      '3yr2bd7t00y82bf6e01sz2bg6i00mm2el8301892ek7k021m2ej7c024j2ek7p02zw2eh88035q2eg7103yq2ek7e00v82ek7c00y72ei6w0' +
      '1532ei6b01b02en7z01n52el7901py2ej7101t02ej6r01w02ej6u01ys2el7d032o2eh7603vu2en7200g92hc9z02zv2hg8i00mm2hi820' +
      '0pg2hj7y00sh2hj7m00v92hj7c00y72hi7601pu2ho7w01sx2hn7d01vx2hm7901ys2hn7u032q2hi77035p2hl7703yn2ho8i011g2hj6v0' +
      '15h2hn7c03bg2hl6s03e62hm71047t2ki8i00mn2kk8c00ph2kj7g00sh2kg7700v92ki7f00y72ki7k01192kk7202zu2ki77032n2ki6g0' +
      '35p2ki6e038j2ki6x03bh2kk7003h62kk7303e82kn6u00ph2nj7s00v92nk7c01h92ne6e01k02nd6q02dk2nf7102pq2ne7202zr2ng750' +
      '32p2ng6v035q2nk6s038l2nk6i03bi2nh7n03jn2nk7u03mr2ni7703ps2ni6w03sr2ng6801pt2q77p01sz2q87l01vx2q68001b32q7610' +
      '1e92q66h01h72q96l01k22qa6902ae2q66p02dj2qb7p02pm2q56602zt2q86m032s2qb6l035q2q96q03vu2q87c02dw0bw9g12gp0bv9g1' +
      '2jt0bt9g12mn0bv9g12b50c19g128f0c89g12t90c89g125x0ci9g132p0f09g11zv0f79g122v0f59g13020f59g11uj0ff9g11x10fa9g1' +
      '35o0fe9g11u40ic9g132q0ia9g135n0id9g13890ic9g13b00ie9g11on0if9g11rf0if9g12xa0ih9g13020ih9g13e80jl9g11kz0lp9g1' +
      '1o70ll9g12dp0lj9g12wv0lj9g132u0lj9g13dy0lr9g11ib0lt9g11r70lo9g13b10lo9g13h20ls9g11f70mp9g13kr0mn9g11kt0p09g1' +
      '2si0p29g13h40p29g13ji0p59g11er0pa9g11i60p59g12zn0p59g13mc0p69g11bl0pn9g13ph0pu9g118x0sm9g11bi0sp9g12gh0sh9g1' +
      '2mt0sj9g13pj0sm9g13sg0so9g11eu0sr9g11hw0sr9g11ko0sr9g12ai0sr9g12sf0sm9g13h50sm9g11650t39g113g0vt9g115y0vv9g1' +
      '1bf0vv9g12mq0vt9g12wd0vr9g13hd0vv9g13sg0vu9g13vb0vt9g13ph0vy9g11140ys9g114k0z39g12gi0z29g13040z29g13yg0yy9g1' +
      '1nx0z79g135m0z59g13se0z59g13vl0z59g11r70za9g10yn1019g10yv12h9g11kv12j9g120a12m9g12jj12h9g135t12j9g13mc12k9g1' +
      '3vq12h9g13yi12h9g141i12l9g10w312r9g11op12m9g11uj12m9g10tq15m9g10wd15j9g12d515o9g12wv15o9g132o15m9g141k15j9g1' +
      '44515l9g123k15t9g13yn15o9g10sr18g9g146718d9g10w818l9g132z18l9g13pp18n9g141u18l9g10pu1bn9g10yl1bn9g11b81bs9g1' +
      '1ha1bs9g12mt1bl9g13bl1bn9g13mk1bp9g13yp1bp9g144z1bp9g14831bn9g10sr1bs9g111x1bs9g11nv1bs9g10nr1ep9g10pm1eq9g1' +
      '1qn1ep9g12wx1er9g135p1er9g13vv1ep9g145b1ep9g14a11ep9g12wq1hrb012zn1hpal132k1hu9o10ms1hw9g10pk1hr9g12a81hr9g1' +
      '2da1hr9g12sp1hr9g135h1hw9g13ys1hr9g14561hr9g14bi1hu9g14831hw9g13161jbc812vg1j29g12yc1j6al12s91kqa512u81kj9g1' +
      '2wu1kkad12zn1kob0132m1kqad10kq1kq9g12mo1kq9g135i1ksad144u1ko9g14c11kl9g10mx1kt9g10ph1kr9g111n1kt9g11yp1ko9g1' +
      '2pd1kt9g138c1ky9g13bj1kv9g12yh1mbc312vd1m39g12pg1nlad12sb1nh9g12wv1nla512zr1nn9g138a1nsal13b61nq9x10ka1nq9g1' +
      '2mq1nq9g12u31nl9g132p1nl9g135k1nq9o14b01nl9g14ea1no9g12gh1nq9g13dy1nv9g12ns1ozbk12qz1p39g12v91p39g12jd1qgb71' +
      '2mk1qjb712wv1qfal12zo1qead118g1qn9g12ge1qk9x12pg1qk9x12sa1qi9g12u31qi9g135o1qg9g138e1qi9g13ba1qmad13e11qnal1' +
      '4fi1qi9g10i91ql9g10ka1qn9g13gz1qt9g14dd1qi9g13jx1qs9g13fk1ryc812i31s4c812nt1s0at12r11ry9o12v81s09o12di1tfad1' +
      '2ge1tfad12je1tf9g12mk1tib012pg1ti9x12s81ta9g12wf1tfat13e01tiad10he1tm9g12tv1tk9g12zs1tf9g13bb1tf9g13gw1toad1' +
      '3jp1tpal13mm1ts9g14di1tf9g14ga1tk9g115h1tn9g138j1tk9g13q11tp9g147t1tk9g12r61v0b013l71v7c812et1v09o12nu1v0a51' +
      '2v41v7c812gc1wgb712ad1wha512df1wha512ja1wiat12mi1whad12pe1wiad12sl1wi9x12w81wia513jq1wk9x10h01wm9g13bd1wj9g1' +
      '3h21wm9o13mo1wqat13pi1wqad13sk1wu9g14gp1wh9g11e91wv9g11h21wr9g127g1wr9g138h1wp9g12hr1y0c812bw1y0ad12f21y2b01' +
      '2kt1xzb712nu1y0ad12r21y1bk13qz1y8c811e51zfat127e1zgat10fi1zg9g11b81zjb011h51zjal11jz1zpat124m1zpb012ae1ziad1' +
      '2df1zja512ge1zobk12jb1zjal12me1zj9o12ph1zk9x12w61zjb013mm1zoa513pj1zjal13sj1zob014if1ze9g118i1zra511n11zta51' +
      '3js1zo9g13vl1zta5138j1zo9g13h71zr9g12c0219c312hr213al12r6214b0119r2139g125x2129g128z2169x12kx2169x12nz217a51' +
      '21h22gb012w622kb7115t22jal118j22lal11b522lal11ea22g9g11jy22kad11n022mad11pq22o9x11yq22mad124k22kad127j22lal1' +
      '2af22lal12df22la512gf22lal12je22la512mg22la512pi22la512so22mad13ms22o9g13vm22mad13yk22o9x14ix22g9g10ev22l9g1' +
      '13g22t9g11sv22va513js22n9g13pr22l9g13sj22l9g141i22s9x11vx22v9g144r22q9g114d2419o120423z9x12302429o1262242a51' +
      '29524cc812hv2409x12ky242al11752449g113925g9x115s25gal11ps25jb711st25jc311vu25jc811yp25kbq121h25fal124j25fa51' +
      '27j25iat12gb25hal12jg25g9x12mg25iad12st25jbd12wh25f9g13gz25lbd13yk25g9x141m25kb7111425mad118l25kad11ea25d9g1' +
      '1n625k9o12ad25d9g13dy25nb013vv25d9g144q25oad147m25pa514j725d9g10el25n9g10yd25s9g14an25p9g14di25n9g10zn26t9o1' +
      '3fi26ual1465272bq114c26y9g117626z9o122w270ad12ht26ya5112726w9g111028cbq118d285al121j28dbd13h128bbq144r28aal1' +
      '4am28dbk10yb28hbx113928fal115u28gat11n628a9g11yr28a9g124j28dal12g928fal12jd28fat12mb2859g12sq28b9x12wj2879g1' +
      '3b628fb013dy28fb013jn28ibd13ml28fat13yp2879g147o28fb014dh28fat10ed28h9g10ve28k9g138e28f9g13ph28o9x14gb28j9g1' +
      '4j728f9g10sm28p9g14ey29mbk13o72tnal13r62tmal13u72tja513x62tqb7110w2ui9o113k2uj9x13bb2uxa513e32uzal13h12uyat1' +
      '3jv2uxal13mq2uwad13po2uyal13sr2uxal13vo2uyb013yn2uxa5144m2un9g10en2uv9g14iv2uv9g10y62vc9g13x62w19x13cp2w19g1' +
      '3fj2w39g13l62w69g13o82w69g13rb2w79g13u72wfal13ij2w69g10y32x0al110u2x2al113f2wya510v72x09g13h02xeb713vv2xab01' +
      '3yn2xab0141p2x9at144q2x9al10f32x79g10hd2x59g11n12x59g12x12xia512zw2xial132p2xfa5135l2xe9x138j2xfa513bc2xead1' +
      '3e82xfa513jv2xfal13mp2xhal13po2xiat13sm2xibk147n2xe9x14am2x89g14dg2xa9g14g02x59g14im2x89g10sh2xa9g10wl2ybbx1' +
      '2vj2yabd12yf2ybal14382yib714682yjat13162yh9g13432yo9g13732yo9g139v2yo9g13fq2yq9g13ii2yq9g13cp2yt9g13lo2z0a51' +
      '1jy2zkb010sf2znal10v72znal10y12zna511gz2znal11n22zn9x127n2zi9g12p92zwb012x02zs9x10pk2zu9o113g2zs9g124j2zn9g1' +
      '2mb2zzal12s52zval12ud2zs9g12zx2zxa5132p2zw9x135n2zv9g138j2zxa513be2zx9o13ea2zx9o13h42zwad13jz2zxal13mr2zl9g1' +
      '3vw2zu9g13yo2zu9g141r2zxal144r2zzal147r2zxal14an2zxal14di3009o14g42zu9g10fn2zv9g10mu2zw9g115w3029g11e52zx9g1' +
      '1pt2zx9g12je3029g14hy2zx9g11sv3029g121h3029g14f2318c810qw312bd11fh310al12ku315at146a31ebq12np31ba512qr31ba51' +
      '2th31d9o12vt31a9g12yh31bad131b31ba5134631cal137531ba5139v31d9o13cu31ea513fr31ba5149431fbd14c331eb010ph32nat1' +
      '0se32mb711e432jb711gy32eat144r32lat10gy32p9g10jw32qad10mp32pal11b432oad12di32ybk12gb32tal12jb32rat12me32ra51' +
      '2pa32ra512s532ral12x332ual12zx32tat132p32ub0135o32ra5138m32s9x13bg32qal13ec32qad13h632qat141s32k9g147r32rat1' +
      '4am32sal14dn32ub014gf32pa5124j32k9g12ue32s9g12ai32w9g12bq341bk14f0348c810l934bc310o134dc811cm343b012ks348ad1' +
      '348348ad1373347b0139u347ad13fw34dbd12hq34b9g12np3489g12qv34dal12tk34eb012vw34bal12yk34fbk131e34aad13cs3489o1' +
      '2ew34c9g10mp35ka5118k35iad11b535hal11dw35iad12x435iad14di35mad10hd35m9g10jw35qad10pi35k9g115u35qad127n35m9g1' +
      '2ai35o9o12di35o9x12gc35m9g12je35o9o12mc35qad12p835oa512s635qad12ui35m9g130235m9g132q35qad135o35r9o138j35ra51' +
      '3bc35n9x13ea35o9x13h435qad14g535m9g12bx376b712kt375b71177375a5128o37fbx12eu3759x12hv375a512nt376al1346379b01' +
      '375375a5139x375a513ct3749x13e738bb0111438kad113838ha5115u38kat118m38iat11sv38lal11vy38kad11yq38kad121i38mal1' +
      '24k38mb012ag38l9x12dl38k9x12gc38m9o12jd38k9x12md38jal12p938lbd132q38iad135q38kad138k38kat13bc38kat14di38e9g1' +
      '0i538h9g10k038j9g11bb38h9g12us38j9g11ua3a9c812613a4c8128w3a2c812bx3a2c8114h3a5bx11xd3acc812063abc812313aac81' +
      '2ew3a4at12hv3a4bk12ku3a5bk13443a4c313753a4bk139z3a4bd11273a49o13bg3b49o10y73bibd115u3bibk12dg3bial12gg3bgb71' +
      '2jd3bhal12mb3bba5132s3beal135q3bcad138l3bfb010k63be9g11113blal11393blal11n33bpad11po3bi9o12af3blal12ux3bb9g1' +
      '3q13bb9g14dk3be9g11bb3bj9g127q3bl9g11uc3d3c812623d4c813463cuc810zk3d4c811re3d6c811xc3d4c812083d3c812303d4c81' +
      '2bw3d3c811oc3d1b012903d3bk12et3cyat12gc3e2b7135r3e0b0132w3e6ad10va3eead10y23ejb711jy3ejb7138j3dy9g10kp3ed9g1' +
      '0ms3ed9g11103ela511393ef9g11h23es9x11n03emad11pr3ei9g11yr3ef9g121l3el9g124l3ej9g127o3ek9g12ah3em9x12df3ena51' +
      '4av3ed9g12633g2c811r83g2c811xe3g2c8122x3g3c811oe3g1c812063g5c812953g5c811ii3g4at11lg3g5bx11h03hibq10va3hgad1' +
      '0y33hhat11133hjat11e43hlb711jy3hmal121h3hkb012af3hlbd10mv3hd9g11my3hm9x11pr3hk9g11yu3hn9g124j3hk9g127q3hp9g1' +
      '47r3hh9g14ag3hf9g11sv3hk9g144r3hk9g11r93j0c811xc3ixc812633j1c811fj3j2c811lg3j2c811ob3j2bk12083iyb712323j4c81' +
      '1ii3j6bk11e03kha511h53khal11jz3kmb011n03kkal11vy3kk9g121h3kjal124j3kmb0127n3khal147y3kc9g10pf3kh9g10y13kh9g1' +
      '1b93kp9g11po3kj9g11su3kl9x12ac3kk9g144p3kf9g11uc3lyc811xd3lsc811fh3m1c811ld3m4c811r73m0c812023lybq122z3m0c81' +
      '1if3m2bd11oc3m1bk11bd3ngbd11e53nib711yq3ngb0118l3nja511gz3njal11jv3njat11n03niad11pn3njat11su3nkad11w03nial1' +
      '21j3njal124l3njal144g3nc9g146n3n79g10sh3nj9g10v93ne9g115t3nm9o11793otc811fh3otc811ld3owc811cq3otbk11ig3oxbd1' +
      '2343oyc811a13p1bq11oc3oyal12003p0at115t3q8bd10sm3q69g11383qb9o118m3qfb711bd3qbb011e63qeb011h33qhb011jy3qgb71' +
      '1mw3qcb711pj3qba511yu3qe9o121k3qebk124i3qcad14493q39g10v43qb9g10y63qb9g11133qb9g141n3qd9g11cl3ryc311fh3rxbx1' +
      '1ii3rwat11bd3t9at11e63t7bk10v43t89g118o3ta9g11h23tdb011ju3tdb0141p3t39g10y13td9g11133td9g11363td9g13st3t89g1' +
      '3vt3tb9g13yn3t89g11e53uc9g11gx3wa9g13yn3wa9g10y13wf9g11133wf9g11393wh9g118q3wi9g11bd3wk9o11e13wn9g13st3wa9g1' +
      '3vt3wd9g13vo3ze9g110y3zh9g113b3zh9g11bd3zh9g13ha3zh9g13k23zh9g13mz3zh9g13pt3zf9g13st3zh9g113b41z9g115y4299g1' +
      '3st4249g118l4299g11bb42b9g13h54249g13mx4279g13pr4299g116344m9g13mw4549g13pp44z9g11bd45b9g13jx45b9g118l45l9g1' +
      '1ba4889g11ec4889g13h04889g13jw4869g11h748d9g13e34889g11ha4ba9g138o4b59g13bd4b79g13e84b79g13gv4b59g11k94bf9g1' +
      '1n64bf9g11ke4dd9g13bg4dx9g11n84ec9g135u4ec9g138l4e99g11pv4ef9g11t54eh9g11w24eh9g12gc4eh9g12xf4ec9g130c4eh9g1' +
      '32z4ec9g135w4gp9g11tf4h99g11vz4hh9g11yz4hj9g121r4hj9g124l4hh9g127q4hj9g12ai4hj9g12dk4hj9g12gc4hj9g12j74hh9g1' +
      '2m64hj9g12p14hh9g12s04hj9g12un4hj9g12xf4hj9g13074hj9g12ry4k69g124q4ka9g127q4ke9g12ai4kg9g12gc4kg9g12j44kg9g1' +
      '2p34kb9g12df4kl9g12m34kj9g13fk29wc812i32a1c812nt29xat12r129v9o12v829x9o12di2bcad12ge2bcad12je2bc9g12mk2beb01' +
      '2pg2bf9x12s82b79g12wf2bcat13e02bfad10he2bj9g12tv2bh9g12zs2bc9g13bb2bc9g13gw2blad13jp2bmal13mm2bo9g14di2bc9g1' +
      '4ga2bh9g115h2bk9g138j2bh9g13q12bm9g147t2bh9g12r62cxb013l72d4c812et2cx9o12nu2cxa512v42d4c812gc2edb712ad2eea51' +
      '2df2eea512ja2efat12mi2eead12pe2efad12sl2ef9x12w82efa513jq2eh9x10h02ej9g13bd2eg9g13h22ej9o13mo2enat13pi2enad1' +
      '3sk2er9g14gp2ee9g11e92es9g11h22eo9g127g2eo9g138h2em9g12hr2fxc812bw2fxad12f22fzb012kt2fwb712nu2fxad12r22fybk1' +
      '3qz2g4c811e52hcat127e2hdat10fi2hd9g11b82hgb011h52hgal11jz2hmat124m2hmb012ae2hfad12df2hga512ge2hlbk12jb2hgal1' +
      '2me2hg9o12ph2hh9x12w62hgb013mm2hla513pj2hgal13sj2hlb014if2hb9g118i2hoa511n12hqa513js2hl9g13vl2hqa5138j2hl9g1' +
      '3h72ho9g12c02j6c312hr2j0al12r62j1b0119r2j09g125x2iz9g128z2j39x12kx2j39x12nz2j4a5121h2kdb012w62khb7115t2kgal1' +
      '18j2kial11b52kial11ea2kd9g11jy2khad11n02kjad11pq2kl9x11yq2kjad124k2khad127j2kial12af2kial12df2kia512gf2kial1' +
      '2je2kia512mg2kia512pi2kia512so2kjad13ms2kk9g13vm2kjad13yk2kl9x14ix2kd9g10ev2ki9g113g2kq9g11sv2ksa513js2kk9g1' +
      '3pr2ki9g13sj2ki9g141i2kp9x11vx2ks9g144r2kn9g114d2ly9o12042lw9x12302lz9o12622lza512952m9c812hv2lx9x12ky2lzal1' +
      '1752m19g11392nd9x115s2ndal11ps2ngb711st2ngc311vu2ngc811yp2nhbq121h2ncal124j2nca5127j2nfat12gb2neal12jg2nd9x1' +
      '2mg2nfad12st2ngbd12wh2nc9g13gz2nibd13yk2nd9x141m2nhb711142njad118l2nhad11ea2na9g11n62nh9o12ad2na9g13dy2nkb01' +
      '3vv2na9g144q2nlad147m2nma514j72na9g10el2nk9g10yd2np9g14an2nm9g14di2nk9g10zn2oq9o13fi2oral14652ozbq114c2ov9g1' +
      '1762ow9o122w2oxad12ht2owa511272ot9g11102qabq118d2q2al121j2qabd13h12q8bq144r2q7al14am2qabk10yb2qebx11392qcal1' +
      '15u2qdat11n62q79g11yr2q79g124j2qaal12g92qcal12jd2qcat12mb2q29g12sq2q89x12wj2q49g13b62qcb013dy2qcb013jn2qfbd1' +
      '3ml2qcat13yp2q49g147o2qcb014dh2qcat10ed2qe9g10ve2qh9g138e2qc9g13ph2ql9x14gb2qg9g14j72qc9g10sm2qm9g14ey2rjbk1' +
      '2jt0br6e22b30bx6022dv0bs5w22gp0bs5v22mn0bu6322q60c06d228a0c46c22td0c675225t0cf5y22300cs5l232r0ez7s222u0f0672' +
      '3020ez6s21x40f66v21zv0f56422dq0f36122tb0f35w22xg0f571235m0ff7821uh0ff6q23az0i67s21ol0ib6z21re0i96321u80i8532' +
      '2xa0id6p232v0ia5z235s0ic5p23880i96622ds0id5823000ic5421l60ji5b23ec0jg6221i80lr7q21l10lq6221o50ll5r21r50ln542' +
      '1u00lj5k22dp0li4r22wy0li4b232x0lq6123aw0lm6x23e30lk6a23h40ls7s23kq0mp7g21f20ms7s21eu0oz6l21i60p57s21ku0ow542' +
      '3e30oz6123h30p16323jk0p16522sl0oz4022zq0p35c23mc0p97b21bg0po7s23ph0pw7s23sf0sm7s218v0sl7p21et0sm6v22gd0sj462' +
      '3h50sl5k23jq0si5123me0sj6023pl0sj5v21680t17k21bh0sm4o21kl0sm5322710sq6d22af0sk4422jp0sl5822mr0si3y22sf0sm4a2' +
      '35r0sr6521hv0sq3p213g0vt7s232l0vp6p23sj0vr6823v90vq7s21610vq4d218w0vt5l21be0vr5u21hn0vu4w22mu0vt4t23hg0vt4h2' +
      '2wj0vt3z235n0vv4f21130yl7s23yn0yv7s23vm0z16b214l0z55521r70z85i22a50z45l22gi0yy4622t20z15r23010yz48235o0z25i2' +
      '3hy0z46d23m30z35j23si0z35t20yj1056w20z012e6o23yj12d6j20w412q7s212012b46218e12i6221i012i5m21kx12g3r23mb12i442' +
      '3pn12e5b23sf12g5i23vn12g5y241x12n7r21op12m5k21un12l5b220j12m3v223r12m5r22jk12g3g235u12j3b20tn15k7s20w715d6v2' +
      '44715m7s20z015h5421bq15k6w23yq15j5t241n15j5m21hu15m4x223i15q3g226z15q4x235q15o5h23i515n5e20sm18c7s246c18g7s2' +
      '0w618h7020zi18l6f215m18l5w21ep18k5z21kt18g5m21rh18o6422pw18n5w23si18k5623vp18h5f241t18k6c218y18o47233318p4d2' +
      '3pp18n3v20pq1bo7s24831bn7s20sr1bn5v20vm1bo5m20yh1bm44211w1bn6021nr1bp5k21ue1bn5s223r1bo5w229w1bn5y22ms1bm592' +
      '3bo1be3k23ix1bq5623mt1bk3s23pw1bn5l23vo1bn6423ys1bk4g24511bn6i21b81bs4h245h1ej6o249l1em7s20si1eq6820yd1eq5n2' +
      '1uj1ep5d22jk1en6122wy1ep6q235r1ep5823fe1en5223mo1er6823sl1ep4z24261eo5823vs1es4c20mp1ht7o24bj1hr7s20ph1hr6q2' +
      '0va1hs67218g1hq5i21qg1hr5v22a31hr7022gf1hq5j22pq1hr6622sn1ho4n235l1hu5224861hu7f22da1hr3q23mf1ht3v23ys1hr3r2' +
      '4ch1kl7s211n1ko5y23yt1km6324831kl6w20pi1kp4w20sj1ko5e21yo1ko4n22141ko4w22jb1kp5y22mq1kt4t23881kw6x23bf1kp4o2' +
      '3e81ko5a20k51no7s24ec1nj7s232o1nk5r23ys1np5h241v1nn5l244t1nm6424811nn6b24ay1nm6q20ms1ns5y20si1nq4d21nb1no4b2' +
      '2gh1nq5x22jd1nr5v23dz1nv65235q1qh5z238e1qh6b20mp1qm5p215c1qo4y22a81qm4m23jy1qo5r20hd1th7s22zu1tc7224dk1th722' +
      '4gf1ti7s20k11tf5n20mo1ti6u20pf1tf6f20si1tf5d20va1tg6222aa1tf65238k1tf5g23bd1td6723vw1tg58241r1tg6g244s1tg612' +
      '47u1tf6b24aq1ti7923pz1tn5624gz1wj7s20gv1wm7s20jz1wm6x227e1wn6w238j1wm5e23e61wi5r244s1wm69247w1wl6s24ar1wm6m2' +
      '4dn1wm7020pf1wo5z20si1wo5n211p1wm5i21h41wq6l21jz1wo6423bh1wn56241s1wm5q24ig1z87s24g31zl7c20jz1zn6m238j1zm5p2' +
      '3js1zl5r241p1zp62244r1zm66247u1zl6824ao1zk6n24dh1zm77213b1zo4a23h61zq5n24ix22i7s20ew22j7s20hg22i7320jy22i702' +
      '1e622e6o21ha22d4z23sn22h6w24ao22j6z24dh22h7824g922h7923jo22l5623mo22k5e23pu22k5h244o22l6x20eg25k7s20ha25k742' +
      '0jv25l6m21e625f5i23vt25f5i24di25i7324gb25k6n24ja25i7s20mo25m6320sh25m5u20ea28h7r21n428b5a22wn28b6923yo28b5m2' +
      '0h628i6m20jx28l6y20mo28j6b20sh28q7k238j28f6023sq28h5w20ph28n5v213r2uj6y20ek2uw7m20h82uu6n20jw2us6c20mo2ur662' +
      '4g62ur6h24iy2us7r213i2x067215k2wo5f21n12x37i24di2x76z24hf2x77s20ex2x97o20hf2xa7520k02xa7a20ms2x87g20pk2x9762' +
      '4al2xa7n227k2zk7s214l2zq7j224j2zr7r20k12zu7b21pt2zq6o21yu2zs76224i32h7g20gr32q7s23sy32k5b20mp38i7c21b938h6u2' +
      '0pf38l6t21e238i5k21pu38o6u22ux38f4723q538m5b241x38n6q24aq38l6k20k23bk7s24ap3bi7r24di3bf7s20mq3bk7i20pf3bj6p2' +
      '0v83bi6t21e33bh6y23q33bj6l244u3bh6i21bh3bh5322uy3bg40241x3bl6f24az3eg7s20ph3ei6o21e53eh5z23083eh7d241v3ei6j2' +
      '44v3ej7a247w3ei7k20mr3hd7s24ak3ha7s20v83hk7g22df3he6c247u3hf7s20ph3hh7521bg3hi6023n53hi5r23q23hj63241u3hm7e2' +
      '44u3hn7n247z3kd7s20pa3ki7s20v83kg7s20y23kh7l241u3kk7d244t3kh7s20sd3kk7o23sy3km6y23w13kl7420sb3ni7s227l3ne6r2' +
      '3yv3ni7f241t3nh7f22v03nk5t23ef3nk6c23n23nj6720sk3qa7s244g3q77s20v33qc7s20y53qb7i241p3qd7r23n23qg6m23w03qi7o2' +
      '3yt3qf7k20v23ta7s23yq3ta7s241s3t77s20y33td7i210y3tb7n21383ta7h215s3ta7j23n13ta6w23q13ta7723sw3tb7p23vv3ta7s2' +
      '3yp3w87s20y13wk7s218k3wk7n21bf3wi7s23n03wb7f23px3we7l23sv3wd7m23vu3we7s210y3wk7h21373wk7222xi3wj6n23vs3ze7s2' +
      '18l3zk7s21be3zh7s238q3zf6s23hc3zf7h23k73ze7m23mx3zh7n23px3zh7s23ss3zh7s215x3zn73213c4247s23su4287s215v42b7s2' +
      '18m42a7n21bd4296q21e74276i21k44267021pz4256r21vy4236g224k4256x22s442676235y4276z238p4267d23ee4267r23h84267f2' +
      '3k24297o23mx4267s23px4297s216144l7s23pr4517s21b845f7s21e845b7i21k34596y21t14586q21w14577721yt4576l22af4586g2' +
      '2dh4586x235x4566z238q4566y23bk4587423ed4587623h64597s23k345b7s218j45q7s21h445e7d22uv45a6j21ba4897s23h448a7s2' +
      '3jw4897s21h548c7s21k448c7s21n748a7l21q14897d22dh4897522s248a7922xk48b6y230h48b76235x48b7b238p48b7e23bj48a7s2' +
      '3e848b7s23gy4b07s21h94be7s23e64ba7s21n74be7s21q04bc7521w04bb7921yu4ba72224l4bb7322af4bb6w22df4bc7522rz4bc7g2' +
      '2ut4ba6y22xk4bc78230d4bb7323344ba79235w4ba7h238n4b97m23bh4bb7s238m4ed7s21n84ei7s21q24ei7s21t14ej7s21vy4eh7n2' +
      '1yu4ei7j224n4eh7p227m4eg7a22dg4eg7e22gc4ej7g22p04ef7722rz4ef7e22ur4eh7522xj4ej7d230c4eh7k23354eg7q235t4ee7n2' +
      '2j94ej77235y4go6f21t84hc7s21w04hi7s21yv4hk7s221q4hk7s224m4hi7s227o4hh7s22ai4hk7s22df4hi7s22gb4hi7s22j84hj7s2' +
      '2m54hj7j22p04hi7q22s04hj7o22xg4ho7s23084hm7s22ry4k57s224m4ka7s227q4ke7s22af4kh7s22df4kk7s22ga4kh7s22j64kh7s2' +
      '2m44kh7s22p04kg7s20hd2be7s22zu2b97224dk2be7224gf2bf7s20k12bc5n20mo2bf6u20pf2bc6f20si2bc5d20va2bd6222aa2bc652' +
      '38k2bc5g23bd2ba6723vw2bd58241r2bd6g244s2bd61247u2bc6b24aq2bf7923pz2bk5624gz2eg7s20gv2ej7s20jz2ej6x227e2ek6w2' +
      '38j2ej5e23e62ef5r244s2ej69247w2ei6s24ar2ej6m24dn2ej7020pf2el5z20si2el5n211p2ej5i21h42en6l21jz2el6423bh2ek562' +
      '41s2ej5q24ig2h57s24g32hi7c20jz2hk6m238j2hj5p23js2hi5r241p2hm62244r2hj66247u2hi6824ao2hh6n24dh2hj77213b2hl4a2' +
      '3h62ho5n24ix2kf7s20ew2kg7s20hg2kf7320jy2kf7021e62kb6o21ha2ka4z23sn2ke6w24ao2kg6z24dh2ke7824g92ke7923jo2ki562' +
      '3mo2kh5e23pu2kh5h244o2ki6x20eg2ni7s20ha2nh7420jv2ni6m21e62nc5i23vt2nc5i24di2nf7324gb2nh6n24ja2nf7s20mo2nj632' +
      '0sh2nj5u20ea2qe7r21n42q85a22wn2q86923yo2q85m20h62qf6m20jx2qi6y20mo2qg6b20sh2qn7k238j2qc6023sq2qe5w20ph2qk5v2'
  };
  function hash(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
  function makeOrb(root) {
    var art = root.querySelector('.mpv-art');
    if (!art || !document.createElement('canvas').getContext) return null;
    var cv = art.querySelector('canvas.mpv-orb');
    if (!cv) {
      cv = document.createElement('canvas');
      cv.className = 'mpv-orb';
      cv.setAttribute('aria-hidden', 'true');
      art.insertBefore(cv, art.querySelector('.mpv-pill'));
    }
    var ctx = cv.getContext('2d'), dpr = 1, scale = 1, on = false, raf = 0, t0 = 0, lastT = 0;
    var R = ORB.radius, cx = ORB.centre[0], cy = ORB.centre[1], D = ORB.data, els = [];
    for (var o = 0; o + 9 <= D.length; o += 9) {
      var x = parseInt(D.substr(o, 3), 36) / 10, y = parseInt(D.substr(o + 3, 3), 36) / 10;
      var ny = (y - cy) / R, rr = Math.sqrt(Math.max(0.0001, 1 - ny * ny));
      var lon = Math.asin(Math.max(-1, Math.min(1, (x - cx) / (R * rr))));
      els.push({ x: x, y: y, r: parseInt(D.substr(o + 6, 2), 36) / 100, t: +D.charAt(o + 8), rr: rr, lon: lon, k: els.length });
    }
    var parts = [];
    function spawn(p, t) {
      var a = Math.random() * Math.PI * 2, r = R * (0.93 + Math.random() * 0.1);
      p.x = cx + Math.cos(a) * r; p.y = cy + Math.sin(a) * r;
      var out = 7 + Math.random() * 18;
      p.vx = Math.cos(a) * out + (Math.random() - .5) * 6; p.vy = Math.sin(a) * out - 3 - Math.random() * 6;
      p.s = 2 + Math.random() * 3.4; p.b = t; p.d = 2.4 + Math.random() * 3.8;
    }
    for (var k = 0; k < ORB.particles; k++) { parts.push({}); spawn(parts[k], -Math.random() * 6); }
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(art.clientWidth * dpr); cv.height = Math.round(art.clientHeight * dpr);
      scale = art.clientWidth / 637;
    }
    function draw(t) {
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      ctx.clearRect(0, 0, 637, 633);
      var rot = ORB.sway * Math.sin(t * Math.PI * 2 / ORB.swayPeriod), half = Math.PI / 2;
      var scanY = -70 + ((t % ORB.scanPeriod) / ORB.scanPeriod) * 780;
      var tick = Math.floor(t * 9), glints = [], rings = [], fine = [];
      ctx.fillStyle = '#fff'; ctx.beginPath();
      for (var n = 0; n < els.length; n++) {
        var e = els[n], l = e.lon + rot;
        if (l > half) l = Math.PI - l; else if (l < -half) l = -Math.PI - l;      // wrap over the limb
        var x = cx + R * e.rr * Math.sin(l), y = e.y;
        var limb = 0.55 + 0.45 * Math.cos(l);
        var w = Math.exp(-Math.pow((y - scanY) / 36, 2));                         // light scan
        var rate = ORB.flicker / 60 / 9 * (y < 300 ? 1.8 : 0.7) * (1 + 4 * w);
        var h = hash(e.k, tick + Math.floor(e.k % 7));
        var type = e.t, r = e.r * limb * (1 + 0.3 * w);
        if (h < rate * 0.4) continue;                                             // switches off
        if (h < rate * 0.75) { glints.push(x, y, 1); continue; }                   // becomes a square pixel
        if (h < rate) type = type === 0 ? 1 : 0;                                  // dot <-> ring
        if (w > 0.4 && hash(e.k, tick * 3) < 0.04) glints.push(x, y, 0);          // sparks in the scan
        if (type === 0) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832); }
        else if (type === 1) rings.push(x, y, Math.max(2.4, r));
        else fine.push(x, y, Math.max(1.4, r));
      }
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.1; ctx.beginPath();
      for (var q = 0; q < rings.length; q += 3) { ctx.moveTo(rings[q] + rings[q + 2], rings[q + 1]); ctx.arc(rings[q], rings[q + 1], rings[q + 2], 0, 6.2832); }
      ctx.stroke();
      ctx.lineWidth = 1.25; ctx.beginPath();
      for (var f = 0; f < fine.length; f += 3) { ctx.moveTo(fine[f] + fine[f + 2], fine[f + 1]); ctx.arc(fine[f], fine[f + 1], fine[f + 2], 0, 6.2832); }
      ctx.stroke();
      for (var g = 0; g < glints.length; g += 3) {
        var sz = glints[g + 2] ? 7.4 : 4.6;
        ctx.globalAlpha = glints[g + 2] ? 1 : 0.8;
        ctx.fillRect(glints[g] - sz / 2, glints[g + 1] - sz / 2, sz, sz);
      }
      for (var p = 0; p < parts.length; p++) {                                    // loose pixels off the rim
        var P = parts[p], age = t - P.b;
        if (age > P.d) { spawn(P, t); continue; }
        if (age < 0) continue;
        var kk = age / P.d, s2 = P.s * (1 - 0.45 * kk);
        ctx.globalAlpha = Math.sin(Math.PI * kk) * 0.9;
        ctx.fillRect(P.x + P.vx * age - s2 / 2, P.y + P.vy * age - s2 / 2, s2, s2);
      }
      ctx.globalAlpha = 1;
    }
    function frame(now) {
      if (!on) return;
      lastT = (now - t0) / 1000; draw(lastT); raf = requestAnimationFrame(frame);
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(function () { size(); if (root.classList.contains('mpv-orb-on')) draw(lastT); }).observe(art);
    return {
      start: function () { if (on) return; on = true; root.classList.add('mpv-orb-on'); t0 = performance.now() - lastT * 1000; raf = requestAnimationFrame(frame); },
      stop: function () { on = false; cancelAnimationFrame(raf); },
      seek: function (t) { lastT = t; root.classList.add('mpv-orb-on'); draw(t); }
    };
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll('.mpv'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
