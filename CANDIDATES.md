# Candidates — The Comment Above the Code (u-mfnakmal-the-comment-above-the-code-35e38026)

Skill: `~/workspace/custom-skills/humor-one-liner/SKILL.md` (read in full before writing)
+ `~/workspace/custom-skills/makefun-short-text-originality/SKILL.md` (gate O1–O4).
Brief juri (competition.yaml / RULES.txt): (1) funny comment about fragile legacy code,
a real dev would leave above code afraid to touch; (2) honesty stings — names a real,
recognisable failure; (3) economical, turn/punchline lands on the last few words;
(4) fresh angle — NOT off-by-one, who-wrote-this, no-comments cliche; (5) reads like
a comment actually left in a codebase, working dev voice, not a contest caption.
Gate: 1–200 karakter. Pot $2 (1st $0,63 … 10th $0,02). Deadline 22:25 WIB 26 Nov 2026;
blind round 1 cutoff 17:43 WIB.
Leaderboard BLIND (scores after_finalize): tidak ada teks pemenang yang bisa di-scan;
andalkan pola skill. O2 dicatat sebagai keterbatasan (lihat bawah).

## C1 — DIPILIH
> The flag is called tempFix. It was added in 2017. It now decides who gets paid, including mine.
- 95 karakter, 18 kata. Setup:punchline 12:6 kata (rasio 2:1, zona target skill 2:1–5:1).
- Twist di kata-kata terakhir ("decides who gets paid, including mine") — flag
  sementara dari 2017 ternyata mengendalikan payroll, dan gaji narator sendiri
  bergantung padanya (self-own). Dua gambar konkret bertabrakan: flag tempFix 2017
  × hari gajian. Angka 2017 dibayar oleh punchline (bukan angka menggantung).
- Tanpa klise lapangan (off-by-one, who-wrote-this, "do not touch", "here be dragons"
  semua dihindari); tanpa kutipan yang membocorkan punchline; tidak menjelaskan leluconnya.
- O1 (26 Nov 2026 ~16:2x WIB): pencarian verbatim `"tempFix" "decides who gets paid"`
  = 0 hit verbatim (hasil hanya halaman tak terkait).
- O2: leaderboard API kompetisi ini BLIND — `GET /api/competitions/<slug>/leaderboard`
  mengembalikan `metrics_withheld: true`, `scores_visible: false`, `placements: after_finalize`
  (dicek first-hand 26 Nov 2026 ~16:2x WIB). Tidak ada teks rival yang bisa dicek
  duplikatnya; scan pemenang segar tidak mungkin run ini.
- O3 struktural (§3 skill short-text-originality): ≥1 nomina konkret spesifik
  (tempFix flag, 2017, pay) + verba transaksi (decides / gets paid) + reframe di
  paruh kedua (flag sementara → pengendali gaji). Bukan ide-pertama generik
  (verba abstrak + nomina generik).
- O4: 5 kandidat dihasilkan (di bawah); ide pertama (C5, "Nobody knows why this works")
  dibuang.

## C2
> This code survived four rewrites and two outages. The engineer who wrote it left in 2019, and it still emails him every Friday.
- 127 karakter, 23 kata. Eskalasi 3-beat, twist di akhir (masih meng-email engineer
  yang sudah pergi). Vivid dan spesifik; angka 2019 dibayar punchline.
- DITOLAK sebagai pilihan: setup 2 kalimat lebih panjang dari C1, punchline
  ("emails him every Friday") adalah asosiasi kedua yang terpikir dari premis
  "engineer pergi" — kurang mengejutkan dari "gaji saya bergantung pada tempFix";
  taruhan (email nyasar) lebih rendah dari taruhan C1 (gaji orang).

## C3
> If you change this line, the checkout page breaks, the warehouse printer starts again, and I will deny ever writing it.
- 119 karakter, 21 kata. 3 konsekuensi bereskalasi, terakhir membalik ke manusia
  (self-own: menyangkal pernah menulisnya).
- DITOLAK: konsekuensi ke-2 (printer gudang) terasa acak, bukan kausal dari baris
  kode checkout — juri kriteria-2 (failure yang recognisable) lebih lemah dari C1;
  punchline "deny ever writing it" adalah varian dekat klise who-wrote-this yang
  secara eksplisit dilarang brief kriteria-4.

## C4
> Do not delete the sleep(3000): removing it once took down payments for an hour, and nobody knows why it helps.
- 110 karakter, 20 kata. Artefak dev nyata (sleep(3000)), failure spesifik
  (payments down satu jam), twist di akhir ("nobody knows why it helps").
- DITOLAK: frasa "nobody knows why" adalah pembuka klise komentar kode rapuh
  (varian "nobody knows why this works"); "Do not delete" juga pembuka generik.
  Punchline "nobody knows why it helps" mengulang ketidaktahuan, bukan membalik
  setup seperti C1.

## C5 — IDE PERTAMA, DIBUANG (O4)
> Nobody knows why this works. The last person who did left in 2019, and the code still CCs him on every deploy.
- 110 karakter, 22 kata. Twist di akhir (masih CC engineer yang pergi) mirip C2.
- DIBUANG: ini ide pertama yang muncul dari prompt ("nobody knows why this works"
  + "last person who understood it left") — umpan konvergen klasik; risiko
  duplikasi byte-identik di lapangan tinggi (pelajaran six-words 24 Nov 2026).
  "Nobody knows why this works" adalah kalimat paling mudah ditebak peserta lain.

## Cek C1–C9 (skill humor-one-liner §4) untuk C1
- C1: nomina konkret baru di punchline ≥1 ("pay", "mine") — LOLOS.
- C2: punchline mengubah taruhan (flag sementara → gaji), bukan hanya waktu/intensitas — LOLOS.
- C3: kata punchline / kata total = 6/18 = 33% (<40%), tanpa penjelasan — LOLOS.
- C4: rasio setup:punchline 12:6 = 2:1 (zona target 2:1–5:1) — LOLOS.
- C5: tanpa segmen kutipan/ironi sebelum pivot terakhir — LOLOS.
- C6: angka 2017 dipakai/dibalik punchline (flag 9 tahun kini atur gaji) — LOLOS.
- C7: belokan baru terjadi di kalimat terakhir — LOLOS.
- C8: kata kerja terkuat ("decides") ada di punchline + objek konkret (pay) — LOLOS.
- C9: lelucon berdiri sendiri tanpa konteks kompetisi — LOLOS.
- G-H1: twist di ≤8 kata terakhir ("decides who gets paid, including mine") — LOLOS.
- G-H5: ≥1 nomina artefak dev nyata (flag, tempFix) — LOLOS.
- Hasil: 9/9 cek + G-H1 + G-H5 lolos.
