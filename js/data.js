const STUDY_DATA = {
  chapters: [
    {
      id: "respiration",
      title: "Respirasi Seluler & Fermentasi",
      originalTitle: "Cellular Respiration and Fermentation",
      color: "var(--theme-orange)",
      colorHex: "#FF6B4A",
      gradient: "linear-gradient(135deg, #FF6B4A 0%, #FF8E53 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      summary: [
        {
          title: "Pengantar & Aliran Energi",
          content: "Sel hidup membutuhkan energi dari sumber luar untuk menjalankan fungsinya. Energi mengalir ke dalam ekosistem sebagai cahaya matahari dan meninggalkan ekosistem dalam bentuk panas. Sebaliknya, unsur-unsur kimia penyusun kehidupan terus didaur ulang. Fotosintesis yang dilakukan oleh tumbuhan menghasilkan O₂ dan molekul organik, yang kemudian digunakan sebagai bahan bakar oleh sel hewan dan tumbuhan itu sendiri untuk respirasi seluler. Respirasi seluler kemudian menggunakan energi kimia yang disimpan dalam molekul organik tersebut untuk meregenerasi ATP, yang menggerakkan sebagian besar kerja seluler."
        },
        {
          title: "Jalur Katabolik & Respirasi Seluler",
          content: "Pemecahan molekul organik adalah proses eksergonik (melepaskan energi). Terdapat tiga jalur katabolik utama:<br><ul><li><b>Aerobic Respiration (Respirasi Aerob)</b>: Mengonsumsi molekul organik dan oksigen (O₂) untuk menghasilkan ATP dengan efisiensi tinggi.</li><li><b>Anaerobic Respiration (Respirasi Anaerob)</b>: Mirip dengan respirasi aerob, tetapi mengonsumsi senyawa kimia lain selain O₂ sebagai akseptor elektron terakhir (misalnya sulfat).</li><li><b>Fermentation (Fermentasi)</b>: Degradasi parsial gula yang terjadi tanpa bantuan oksigen (O₂) dan tanpa rantai transpor elektron.</li></ul><br>Persamaan reaksi kimia untuk respirasi seluler aerobik glukosa:<br><div class='formula'>C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energi (ATP + panas)</div>"
        },
        {
          title: "Reaksi Redoks & Rantai Transpor Elektron",
          content: "Pemindahan elektron selama reaksi kimia melepaskan energi yang disimpan dalam molekul organik, yang akhirnya digunakan untuk menyintesis ATP. Reaksi redoks melibatkan:<br><ul><li><b>Oksidasi</b>: Kehilangan elektron dari suatu zat (zat kehilangan hidrogen).</li><li><b>Reduksi</b>: Penambahan elektron ke zat lain (zat mengikat hidrogen).</li></ul>Selama respirasi seluler, bahan bakar (seperti glukosa) dioksidasi menjadi CO₂, sementara O₂ direduksi menjadi H₂O. Elektron dari glukosa tidak langsung ditransfer ke oksigen, melainkan dilewatkan terlebih dahulu ke koenzim NAD⁺ (menjadi NADH) dan FAD (menjadi FADH₂). Elektron berenergi tinggi dari NADH/FADH₂ ini kemudian dialirkan melalui <b>Rantai Transpor Elektron (ETC)</b> di mana energinya dilepaskan secara bertahap untuk menyintesis ATP."
        },
        {
          title: "Tiga Tahap Respirasi Seluler",
          content: "Pemanenan energi dari glukosa terjadi melalui tiga tahap utama:<br><ol><li><b>Glikolisis (Glycolysis)</b>: Terjadi di sitosol (sitoplasma). Memecah glukosa (senyawa 6 karbon) menjadi dua molekul piruvat (3 karbon). Menghasilkan net <b>2 ATP</b> (via fosforilasi tingkat substrat) dan <b>2 NADH</b> per molekul glukosa. Tahap ini terjadi baik saat ada O₂ maupun tidak.</li><li><b>Oksidasi Piruvat & Siklus Asam Sitrat (Krebs)</b>: Piruvat masuk ke matriks mitokondria. Piruvat dioksidasi menjadi Asetil-KoA (menghasilkan CO₂ dan NADH). Asetil-KoA kemudian masuk ke Siklus Asam Sitrat untuk menyelesaikan pemecahan glukosa, menghasilkan <b>2 ATP</b>, NADH, dan FADH₂.</li><li><b>Fosforilasi Oksidatif (Oxidative Phosphorylation)</b>: Terjadi di membran dalam mitokondria (krista). Terdiri dari rantai transpor elektron dan <b>Kemiosmosis (Chemiosmosis)</b>. Aliran elektron di membran memompa H⁺ ke ruang antarmembran menciptakan gradien proton. Proton mengalir kembali ke matriks melewati enzim <b>ATP Sintase</b> yang memutar turbin molekuler untuk memproduksi sekitar <b>26-28 ATP</b>. Tahap ini menghasilkan porsi ATP terbesar (~90%).</li></ol>"
        },
        {
          title: "Akuntansi ATP & Fermentasi Anaerob",
          content: "Secara keseluruhan, satu molekul glukosa menghasilkan sekitar <b>30 hingga 32 ATP</b>. Sekitar 34% energi dari glukosa berhasil ditransfer menjadi ATP, sementara sisa energinya hilang sebagai panas.<br><br>Jika tidak ada O₂, sel meregenerasi ATP melalui fermentasi atau respirasi anaerob. Fermentasi hanya mengandalkan glikolisis untuk menghasilkan 2 ATP, tetapi harus meregenerasi NAD⁺ agar glikolisis tidak berhenti. Dua jenis fermentasi yang umum:<br><ul><li><b>Fermentasi Alkohol</b>: Piruvat diubah menjadi etanol dalam dua langkah. Langkah 1 melepaskan gas CO₂ dari piruvat membentuk asetaldehida. Langkah 2 mereduksi asetaldehida menggunakan NADH menjadi etanol, meregenerasi NAD⁺. Digunakan oleh ragi untuk fermentasi roti dan bir.</li><li><b>Fermentasi Asam Laktat</b>: Piruvat direduksi langsung oleh NADH menjadi laktat tanpa menghasilkan CO₂. Digunakan oleh jamur/bakteri (pembuatan keju dan yogurt, cokelat) serta sel otot rangka manusia (otot putih) untuk menghasilkan ATP cepat saat kekurangan oksigen.</li></ul>"
        },
        {
          title: "Signifikansi Evolusioner & Biosintesis",
          content: "Glikolisis merupakan jalur metabolisme paling umum yang kemungkinan berevolusi sangat awal dalam sejarah kehidupan Bumi. Karena atmosfer bumi purba sangat miskin O₂, prokariota purba kemungkinan besar sepenuhnya bergantung pada glikolisis untuk menghasilkan ATP. Lokasi glikolisis di sitosol juga mengindikasikan bahwa jalur ini berkembang sebelum adanya organel mitokondria.<br><br>Selain sebagai bahan bakar, zat makanan juga menyediakan molekul kecil (seperti asam amino dan gula antara) yang digunakan dalam jalur anabolik (biosintesis) untuk menyusun molekul organik baru bagi pertumbuhan sel."
        }
      ],
      flashcards: [
        { term: "Respirasi Aerob", definition: "Proses pemecahan molekul organik dengan bantuan oksigen (O₂) untuk memanen energi kimia dalam bentuk ATP." },
        { term: "Glikolisis", definition: "Tahap awal pemecahan glukosa menjadi 2 molekul piruvat di sitosol, menghasilkan net 2 ATP dan 2 NADH." },
        { term: "Reaksi Redoks", definition: "Reaksi kimia yang melibatkan perpindahan elektron, terdiri dari oksidasi (kehilangan elektron) dan reduksi (penambahan elektron)." },
        { term: "Fosforilasi Tingkat Substrat", definition: "Pembentukan ATP secara langsung dengan mentransfer gugus fosfat dari molekul substrat ke ADP, terjadi di glikolisis dan siklus Krebs." },
        { term: "Kemiosmosis", definition: "Mekanisme penggandengan energi dari gradien proton (H⁺) melewati membran dengan kerja ATP sintase untuk memproduksi ATP." },
        { term: "ATP Sintase", definition: "Kompleks protein membran (turbin molekuler) yang menggunakan energi dari aliran proton untuk menyintesis ATP dari ADP dan fosfat." },
        { term: "Fermentasi Alkohol", definition: "Jalur anaerob di mana piruvat diubah menjadi etanol dan melepaskan gas CO₂ untuk meregenerasi NAD⁺." },
        { term: "Fermentasi Asam Laktat", definition: "Jalur anaerob di mana piruvat direduksi langsung menjadi laktat tanpa pelepasan gas CO₂ untuk meregenerasi NAD⁺." }
      ],
      quiz: [
        {
          question: "Manakah persamaan reaksi kimia yang tepat yang menggambarkan respirasi seluler aerobik glukosa?",
          options: [
            "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energi (ATP + panas)",
            "6 CO₂ + 6 H₂O + Cahaya → C₆H₁₂O₆ + 6 O₂",
            "C₆H₁₂O₆ → 2 Laktat + 2 ATP",
            "C₆H₁₂O₆ + 6 CO₂ → 6 O₂ + 6 H₂O + Energi"
          ],
          answer: 0,
          explanation: "Persamaan reaksi respirasi seluler yang benar menunjukkan oksidasi glukosa dengan oksigen untuk menghasilkan karbon dioksida, air, dan energi (berupa ATP dan panas)."
        },
        {
          question: "Di bagian sel manakah glikolisis terjadi, dan berapa energi bersih (net) yang dihasilkan dari satu molekul glukosa?",
          options: [
            "Matriks Mitokondria; menghasilkan 2 ATP dan 2 FADH₂",
            "Sitosol; menghasilkan 2 ATP dan 2 NADH",
            "Krista Mitokondria; menghasilkan 26-28 ATP",
            "Membran Sel; menghasilkan 32 ATP"
          ],
          answer: 1,
          explanation: "Glikolisis terjadi di dalam sitosol (sitoplasma) sel dan memecah 1 molekul glukosa menjadi 2 molekul piruvat dengan hasil energi bersih sebesar 2 ATP dan 2 NADH."
        },
        {
          question: "Mengapa tahap fosforilasi oksidatif mampu menghasilkan jumlah ATP terbesar dalam respirasi seluler?",
          options: [
            "Karena tahap ini memecah glukosa langsung menjadi gas karbon dioksida",
            "Karena tahap ini menggunakan enzim ATP Sintase yang digerakkan oleh gradien proton (proton-motive force) yang dibentuk oleh rantai transpor elektron",
            "Karena asam sitrat mengalami degradasi parsial tanpa bantuan oksigen",
            "Karena terjadi transfer gugus fosfat secara langsung dari molekul organik substrat ke ADP"
          ],
          answer: 1,
          explanation: "Kemiosmosis pada fosforilasi oksidatif memanfaatkan gradien proton (ion H⁺) yang dipompa oleh transpor elektron ke ruang antarmembran. Proton mengalir kembali ke matriks melalui ATP Sintase, memutar turbin enzim untuk menyintesis 26-28 ATP."
        },
        {
          question: "Apa perbedaan utama antara respirasi anaerob dengan fermentasi?",
          options: [
            "Respirasi anaerob menghasilkan asam laktat, sedangkan fermentasi menghasilkan gas oksigen",
            "Respirasi anaerob terjadi di sitosol, sedangkan fermentasi terjadi di mitokondria",
            "Respirasi anaerob menggunakan rantai transpor elektron dengan senyawa non-oksigen sebagai akseptor elektron terakhir, sedangkan fermentasi tidak menggunakan rantai transpor elektron",
            "Respirasi anaerob menghasilkan energi lebih sedikit dibandingkan fermentasi"
          ],
          answer: 2,
          explanation: "Kedua jalur tidak menggunakan oksigen, namun respirasi anaerob tetap memiliki rantai transpor elektron (ETC) dengan akseptor akhir alternatif (seperti sulfat), sedangkan fermentasi sama sekali tidak memiliki ETC dan mengandalkan regenerasi NAD⁺ di sitosol."
        },
        {
          question: "Ketika sel ragi melakukan fermentasi alkohol, gas apa yang dibebaskan pada langkah pertama konversi piruvat?",
          options: [
            "Gas Oksigen (O₂)",
            "Gas Karbon Dioksida (CO₂)",
            "Gas Nitrogen (N₂)",
            "Gas Hidrogen (H₂)"
          ],
          answer: 1,
          explanation: "Pada langkah pertama fermentasi alkohol, piruvat (senyawa 3 karbon) dipecah menjadi asetaldehida (2 karbon) dengan melepaskan gas karbon dioksida (CO₂)."
        },
        {
          question: "Berdasarkan perspektif evolusi, mengapa jalur glikolisis diyakini telah berkembang sangat awal dalam sejarah kehidupan Bumi?",
          options: [
            "Karena glikolisis terjadi di dalam sitosol dan tidak membutuhkan oksigen, cocok dengan kondisi bumi purba yang minim oksigen sebelum adanya mitokondria",
            "Karena glikolisis menghasilkan 32 ATP yang sangat dibutuhkan organisme purba yang berukuran raksasa",
            "Karena jalur ini hanya terjadi pada organisme eukariotik yang kompleks",
            "Karena glikolisis membutuhkan suhu sangat tinggi untuk dapat berjalan"
          ],
          answer: 0,
          explanation: "Glikolisis terjadi di sitosol (menunjukkan ia berevolusi sebelum organel mitokondria ada) dan tidak membutuhkan oksigen. Hal ini selaras dengan kondisi atmosfer bumi purba yang sangat rendah oksigen di mana prokariota awal hidup."
        }
      ]
    },
    {
      id: "cellcycle",
      title: "Siklus Sel & Pembelahan",
      originalTitle: "The Cell Cycle",
      color: "var(--theme-cyan)",
      colorHex: "#00F0FF",
      gradient: "linear-gradient(135deg, #00F0FF 0%, #0072FF 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.5"/></svg>`,
      summary: [
        {
          title: "Fungsi & Organisasi Materi Genetik",
          content: "Kemampuan organisme untuk memproduksi keturunan adalah ciri khas yang membedakan makhluk hidup dari benda mati. Kelangsungan hidup ini didasarkan pada reproduksi sel, atau pembelahan sel. Pada organisme uniseluler, pembelahan satu sel mereproduksi seluruh organisme. Pada eukariota multiseluler, pembelahan sel berfungsi untuk perkembangan dari sel tunggal (zigot), serta pembaruan, perbaikan, dan penggantian sel yang rusak.<br><br>Seluruh DNA di dalam sel menyusun <b>Genom</b>. DNA dikemas menjadi struktur padat yang disebut <b>Kromosom</b>. Kromosom eukariotik terdiri dari <b>Kromatin</b>, yaitu kompleks DNA dan protein histon. Setiap spesies memiliki jumlah kromosom khas. Sel somatis manusia (sel non-reproduktif) memiliki <b>46 kromosom</b> (dua set isi 23), sedangkan gamet (sperma/telur) memiliki setengahnya, yaitu <b>23 kromosom</b>."
        },
        {
          title: "Distribusi Kromosom & Fase Siklus Sel",
          content: "Sebelum pembelahan sel, DNA direplikasi dan kromosom memadat (kondensasi). Setiap kromosom terduplikasi memiliki dua <b>Kromatid Saudara (Sister Chromatids)</b> yang melekat erat pada bagian <b>Sentromer</b>. Selama pembelahan sel, kromatid saudara memisah dan bergerak menuju dua nukleus baru. Setelah terpisah, kromatid tersebut dianggap sebagai kromosom individual.<br><br>Siklus sel terdiri dari dua fase utama:<br><ul><li><b>Interfase (90% siklus)</b>: Fase persiapan dan pertumbuhan sel. Terbagi menjadi:<ul><li><b>Fase G₁ (First Gap)</b>: Pertumbuhan sel dan aktivitas metabolisme.</li><li><b>Fase S (Synthesis)</b>: Replikasi (penduplikatan) DNA secara akurat.</li><li><b>Fase G₂ (Second Gap)</b>: Pertumbuhan akhir dan persiapan pembelahan.</li></ul></li><li><b>Fase Mitotik (M)</b>: Tahap aktif pembelahan, terdiri dari <b>Mitosis</b> (pembelahan materi genetik nukleus) dan <b>Sitokinesis</b> (pembelahan sitoplasma)."
        },
        {
          title: "Lima Tahap Mitosis & Spindel Mitotik",
          content: "Mitosis dibagi secara konvensional menjadi 5 tahap:<br><ol><li><b>Profase (Prophase)</b>: Kromatin memadat menjadi kromosom yang terlihat. Spindel mitotik mulai terbentuk dari mikrotubulus. Sentrosom mulai bergerak menjauh.</li><li><b>Prometafase (Prometaphase)</b>: Selubung nukleus hancur. Mikrotubulus spindel menempel pada <b>Kinetokor</b> (kompleks protein pada sentromer kromosom).</li><li><b>Metafase (Metaphase)</b>: Kromosom berbaris sejajar di <b>Lempeng Metafase</b> (bidang ekuator sel).</li><li><b>Anafase (Anaphase)</b>: Kromatid saudara memisah secara tiba-tiba dan ditarik oleh mikrotubulus kinetokor ke arah kutub sel yang berlawanan. Mikrotubulus non-kinetokor mendorong satu sama lain untuk memanjangkan sel.</li><li><b>Telofase (Telophase)</b>: Dua nukleus baru mulai terbentuk di masing-masing kutub sel, selubung nukleus muncul kembali, dan kromosom mulai mengendur kembali menjadi kromatin.</li></ol><b>Sitokinesis</b> (pembelahan sitoplasma) tumpang tindih dengan tahap akhir mitosis. Pada sel hewan, terbentuk <b>Cleavage Furrow</b> (alur pembelahan) yang menjepit sel hingga putus. Pada sel tumbuhan, dibentuk <b>Cell Plate</b> (lempeng sel) di tengah sel yang kemudian berkembang menjadi dinding sel baru."
        },
        {
          title: "Pembelahan Bakteri (Fisi Biner)",
          content: "Prokariota (bakteri dan archaea) bereproduksi melalui tipe pembelahan sel aseksual yang disebut <b>Fisi Biner (Binary Fission)</b>. Prosesnya tidak melibatkan mitosis:<br><ul><li>Kromosom sirkular tunggal bakteri mulai bereplikasi pada titik spesifik yang disebut <b>Origin of Replication (Titik Asal Replikasi)</b>.</li><li>Dua titik asal replikasi tersebut bergerak aktif ke arah ujung-ujung sel yang berlawanan seiring replikasi DNA.</li><li>Sel bakteri memanjang hingga berukuran sekitar dua kali lipat dari ukuran semula.</li><li>Membran plasma melipat ke dalam, membagi sel induk menjadi dua sel anakan yang identik secara genetik.</li></ul>Karena prokariota berevolusi sebelum eukariota, mitosis kemungkinan besar berevolusi dari mekanisme fisi biner bakteri ini."
        },
        {
          title: "Sistem Kontrol & Titik Kontrol (Checkpoints)",
          content: "Peristiwa dalam siklus sel digerakkan oleh <b>Sistem Kontrol Siklus Sel</b> yang teregulasi ketat oleh sinyal internal dan eksternal. Jam biologis ini memiliki titik-titik kontrol (checkpoints) di mana siklus sel akan terhenti sementara menunggu sinyal 'go-ahead' (lampu hijau) untuk lanjut.<br><br>Tiga titik kontrol utama:<br><ul><li><b>Titik Kontrol G₁ (Restriction Point)</b>: Titik kontrol paling krusial pada sebagian besar sel mamalia. Jika sel menerima sinyal lampu hijau di sini, ia akan melanjutkan ke fase S, G₂, dan M untuk membelah. Jika tidak ada sinyal, sel akan keluar dari siklus pembelahan dan masuk ke fase non-pembelahan yang permanen atau sementara bernama <b>Fase G₀</b>.</li><li><b>Titik Kontrol G₂</b>: Memastikan replikasi DNA pada fase S berjalan sempurna sebelum sel masuk ke mitosis.</li><li><b>Titik Kontrol M</b>: Memastikan seluruh kinetokor kromosom telah terikat oleh mikrotubulus spindel di metafase sebelum anafase dimulai.</li></ul>"
        },
        {
          title: "Hilangnya Kontrol & Kanker",
          content: "Sel kanker tidak merespons sinyal regulasi siklus sel normal secara semestinya. Mereka dapat membelah tanpa kendali karena dapat memproduksi faktor pertumbuhan sendiri, mengirimkan sinyal pembelahan tanpa adanya faktor pertumbuhan, atau memiliki sistem kontrol siklus sel yang tidak normal. Sel normal di laboratorium yang memperoleh kemampuan membelah tanpa batas dikatakan telah mengalami <b>Transformasi</b>.<br><br>Sel-sel kanker yang tidak dapat dieliminasi oleh sistem imun akan membentuk massa abnormal yang disebut <b>Tumor</b>:<br><ul><li><b>Tumor Jinak (Benign Tumor)</b>: Sel-sel abnormal tetap berada di lokasi asalnya tanpa menyebar.</li><li><b>Tumor Ganas (Malignant Tumor)</b>: Sel-sel abnormal menyerang jaringan sekitarnya dan mengalami <b>Metastasis</b> (menyebar melalui pembuluh darah atau limfa untuk membentuk tumor baru di bagian tubuh lain).</li></ul>Terapi kanker meliputi radiasi (merusak DNA sel kanker) dan kemoterapi (obat yang mengganggu langkah spesifik siklus sel pada sel yang aktif membelah)."
        }
      ],
      flashcards: [
        { term: "Genom", definition: "Seluruh informasi genetik/DNA yang dimiliki oleh suatu sel." },
        { term: "Kromatin", definition: "Kompleks longgar dari DNA dan protein histon yang menyusun kromosom eukariotik." },
        { term: "Kromatid Saudara", definition: "Dua salinan identik dari kromosom terduplikasi yang terikat erat pada bagian sentromer." },
        { term: "Sentromer", definition: "Daerah penyempitan pada kromosom tempat melekatnya kromatid saudara secara erat." },
        { term: "Kinetokor", definition: "Kompleks protein khusus pada sentromer tempat mikrotubulus spindel menempel selama pembelahan." },
        { term: "Origin of Replication", definition: "Titik awal dimulainya proses replikasi DNA pada kromosom prokariota." },
        { term: "Fase G₀", definition: "Keadaan non-pembelahan sel di luar siklus sel, terjadi jika sel tidak menerima sinyal lolos di checkpoint G₁." },
        { term: "Metastasis", definition: "Penyebaran sel-sel kanker dari tumor primer ke organ tubuh lain yang jauh." }
      ],
      quiz: [
        {
          question: "Jika sel somatik manusia memiliki 46 kromosom, berapakah jumlah kromosom yang dimiliki oleh gamet (sel sperma atau sel telur) manusia?",
          options: ["46 kromosom", "23 kromosom", "92 kromosom", "12 kromosom"],
          answer: 1,
          explanation: "Gamet manusia bersifat haploid (n) sehingga memiliki setengah dari jumlah kromosom sel somatik yang bersifat diploid (2n), yaitu 23 kromosom."
        },
        {
          question: "Pada fase manakah dari siklus sel duplikasi atau replikasi molekul DNA terjadi?",
          options: ["Fase G₁", "Fase S (Sintesis)", "Fase G₂", "Fase M (Mitosis)"],
          answer: 1,
          explanation: "Meskipun sel tumbuh di sepanjang interfase (fase G₁, S, G₂), replikasi atau penyalinan DNA secara spesifik hanya terjadi pada Fase S (Sintesis)."
        },
        {
          question: "Manakah urutan tahapan mitosis yang benar di bawah ini?",
          options: [
            "Profase → Metafase → Prometafase → Anafase → Telofase",
            "Profase → Prometafase → Metafase → Anafase → Telofase",
            "Metafase → Profase → Anafase → Prometafase → Telofase",
            "Interfase → Mitosis → Sitokinesis → Profase → Telofase"
          ],
          answer: 1,
          explanation: "Secara konvensional, mitosis dibagi menjadi 5 fase berturut-turut: Profase, Prometafase, Metafase, Anafase, dan Telofase."
        },
        {
          question: "Pada tahap mitosis manakah kromatid saudara terpisah secara tiba-tiba dan ditarik menuju kutub sel yang berlawanan?",
          options: ["Profase", "Metafase", "Anafase", "Telofase"],
          answer: 2,
          explanation: "Selama Anafase, protein kohesin dipotong, memisahkan kromatid saudara yang kemudian ditarik oleh mikrotubulus kinetokor ke ujung-ujung sel yang berlawanan."
        },
        {
          question: "Apa yang terjadi jika suatu sel tubuh tidak menerima sinyal kelolosan ('go-ahead') pada titik kontrol G₁ (Restriction Point)?",
          options: [
            "Sel akan langsung membelah tanpa menyelesaikan replikasi DNA",
            "Sel akan hancur seketika melalui proses apoptosis",
            "Sel akan keluar dari siklus pembelahan dan masuk ke fase non-pembelahan yang disebut G₀",
            "Sel akan langsung masuk ke tahap anafase mitosis"
          ],
          answer: 3,
          explanation: "Jika sel tidak lolos checkpoint G₁, ia keluar dari siklus pembelahan sel aktif dan masuk ke fase G₀, yaitu keadaan istirahat non-pembelahan."
        },
        {
          question: "Manakah pernyataan berikut yang tepat mengenai perbedaan sel tumor jinak (benign) dan tumor ganas (malignant)?",
          options: [
            "Sel tumor jinak menyebar melalui pembuluh darah, sedangkan tumor ganas tetap di tempat",
            "Sel tumor jinak tidak dapat diangkat secara medis, sedangkan tumor ganas bisa",
            "Sel tumor jinak tetap berada pada lokasi asalnya tanpa menyerang jaringan lain, sedangkan tumor ganas menginvasi jaringan sekitar dan dapat bermetastasis",
            "Tumor jinak disebabkan oleh bakteri, sedangkan tumor ganas disebabkan oleh virus"
          ],
          answer: 2,
          explanation: "Tumor jinak (benign) bersifat terlokalisasi dan tidak menyebar. Tumor ganas (malignant) bersifat invasif, merusak jaringan sekitar, dan mampu melakukan metastasis ke organ tubuh lain."
        }
      ]
    },
    {
      id: "evolution",
      title: "Evolusi & Seleksi Alam",
      originalTitle: "Descent with Modification",
      color: "var(--theme-emerald)",
      colorHex: "#10B981",
      gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>`,
      summary: [
        {
          title: "Tiga Pengamatan Utama & Darwin",
          content: "Kehidupan di bumi menyajikan tiga pengamatan utama: kecocokan yang luar biasa antara organisme dan lingkungannya (adaptasi), kesamaan ciri-ciri kehidupan yang menunjukkan kesatuan (unity), serta keanekaragaman kehidupan yang luar biasa (diversity).<br><br>Era baru biologi dimulai pada tahun 1859 ketika **Charles Darwin** menerbitkan bukunya yang monumental, *On the Origin of Species*. Darwin mengemukakan bahwa spesies saat ini merupakan keturunan dari spesies leluhur yang mengalami modifikasi seiring waktu. Teori ini terkenal dengan istilah **Descent with Modification (Keturunan dengan Modifikasi)** melalui mekanisme **Seleksi Alam (Natural Selection)**. Evolusi dapat dipandang sebagai sebuah pola (data perubahan makhluk hidup) dan sebuah proses (mekanisme yang mendorong perubahan tersebut)."
        },
        {
          title: "Sejarah Ide & Teori Lamarck",
          content: "Gagasan Darwin didasari oleh kontribusi ilmuwan sebelumnya:<br><ul><li><b>Paleontologi (Studi Fosil)</b>: Lapisan batuan sedimen (strata) merekam keberadaan fosil masa lalu. Georges Cuvier, ilmuwan Prancis, memelopori paleontologi dan mencatat bahwa fosil di strata lebih tua sangat berbeda dengan bentuk modern, namun ia menentang evolusi dan memercayai kepunahan terjadi akibat bencana alam berkala (katastrofisme).</li><li><b>Hipotesis Evolusi Lamarck</b>: Jean-Baptiste de Lamarck mengusulkan mekanisme evolusi pertama melalui dua prinsip utama: <i>Use and Disuse</i> (organ yang sering digunakan akan berkembang, yang jarang digunakan akan menyusut) dan <i>Inheritance of Acquired Characteristics</i> (sifat yang diperoleh selama hidup diwariskan ke keturunan). Mekanisme Lamarck ini keliru secara eksperimental karena sifat yang didapat (misal leher jerapah yang meregang) tidak mengubah informasi genetik yang diwariskan."
        },
        {
          title: "Pelayaran Beagle & Penemuan Seleksi Alam",
          content: "Darwin berlayar sebagai naturalis di kapal **HMS Beagle (1831–1836)** mengelilingi dunia. Pengamatannya yang paling penting terjadi di **Kepulauan Galápagos** di dekat Amerika Selatan. Ia mengamati burung-burung Finch (pipit) yang mirip namun memiliki bentuk paruh yang bervariasi sesuai dengan jenis makanan di pulau masing-masing. Darwin menyimpulkan bahwa adaptasi terhadap lingkungan baru dan asal-usul spesies baru adalah proses yang saling berkaitan erat. Spesies burung Finch tersebut berdiferensiasi secara bertahap dari satu leluhur migran asal daratan Amerika Selatan.<br><br>Pada tahun 1858, Darwin menerima manuskrip dari **Alfred Russel Wallace** yang secara independen merumuskan teori seleksi alam yang serupa saat meneliti di Nusantara. Karya keduanya dipresentasikan bersama di London, mendorong Darwin segera menyelesaikan dan menerbitkan *On the Origin of Species* di tahun berikutnya."
        },
        {
          title: "Prinsip Utama Seleksi Alam",
          content: "Seleksi alam didasarkan pada fakta bahwa individu yang memiliki sifat bawaan (heritabel) yang menguntungkan akan memiliki peluang bertahan hidup dan bereproduksi lebih tinggi dalam lingkungan tersebut. Poin-poin penting mekanisme seleksi alam:<br><ul><li><b>Populasi yang Berevolusi, Bukan Individu</b>: Individu tidak mengalami evolusi selama hidupnya; melainkan, proporsi sifat genetik yang menguntungkan dalam populasi yang berubah dari generasi ke generasi.</li><li><b>Hanya Beraksi pada Sifat Heritabel</b>: Seleksi alam hanya dapat meningkatkan atau menurunkan frekuensi sifat bawaan yang bervariasi di dalam populasi.</li><li><b>Ketergantungan Konteks Lingkungan</b>: Sifat yang adaptif di suatu tempat dan waktu bisa menjadi tidak adaptif jika lingkungan berubah.</li><li><b>Seleksi Buatan (Artificial Selection)</b>: Sebagai analogi, manusia telah memodifikasi spesies lain secara drastis melalui pembiakan selektif (misal ras anjing, tanaman pertanian)."
        },
        {
          title: "Bukti Pendukung Evolusi",
          content: "Evolusi didukung oleh empat pilar bukti ilmiah yang sangat kuat:<br><ol><li><b>Observasi Langsung</b>: Contoh nyata adalah evolusi resistensi obat pada bakteri <b>MRSA (Methicillin-resistant Staphylococcus aureus)</b>. Penggunaan antibiotik penisilin (sejak 1943) dan metisilin (sejak 1959) dengan cepat menyeleksi varian bakteri yang memiliki mutasi resistensi. Bakteri MRSA bertahan hidup karena menggunakan protein dinding sel alternatif yang tidak dapat dihambat metisilin. Seleksi alam tidak menciptakan sifat resisten, melainkan menyaring varian yang sudah ada.</li><li><b>Homologi</b>: Kesamaan struktur tubuh atau urutan gen akibat warisan leluhur bersama (misalnya tungkai depan manusia, kucing, paus, dan kelelawar memiliki struktur tulang dasar yang sama). Perlu dibedakan dengan <b>Evolusi Konvergen</b> yang menghasilkan kemiripan <i>analog</i> pada spesies berkerabat jauh akibat adaptasi terhadap lingkungan yang mirip (misal sugar glider dan tupai terbang).</li><li><b>Catatan Fosil</b>: Mendokumentasikan pola evolusi, menunjukkan transisi organisme kuno ke bentuk modern (misalnya transisi mamalia darat menjadi paus).</li><li><b>Biogeografi</b>: Studi distribusi geografis spesies (dipengaruhi hanyutan benua/Pangaea). Kepulauan sering memiliki spesies <b>endemik</b> yang erat kaitannya dengan spesies daratan terdekat.</li></ol>"
        }
      ],
      flashcards: [
        { term: "Fosil", definition: "Sisa-sisa atau jejak organisme masa lalu yang terawetkan, umumnya ditemukan di lapisan batuan sedimen (strata)." },
        { term: "Seleksi Alam", definition: "Proses di mana individu dengan sifat bawaan yang menguntungkan dapat bertahan hidup dan bereproduksi lebih banyak." },
        { term: "Seleksi Buatan", definition: "Proses modifikasi spesies yang sengaja dilakukan manusia melalui pembiakan selektif sifat-sifat yang diinginkan." },
        { term: "Homologi", definition: "Kemiripan struktur atau genetik antar spesies yang disebabkan oleh hubungan kekerabatan dari leluhur bersama." },
        { term: "Evolusi Konvergen", definition: "Perkembangan struktur atau sifat yang mirip secara independen pada organisme yang tidak berkerabat dekat." },
        { term: "Sifat Analog", definition: "Karakteristik yang mirip akibat adaptasi lingkungan yang serupa (evolusi konvergen), bukan akibat leluhur bersama." },
        { term: "Spesies Endemik", definition: "Spesies yang hanya ditemukan di satu wilayah geografis tertentu di dunia dan tidak ada di tempat lain." },
        { term: "Pangaea", definition: "Superkontinen raksasa yang menyatukan seluruh daratan bumi sebelum terpisah akibat hanyutan benua (continental drift)." }
      ],
      quiz: [
        {
          question: "Siapakah ilmuwan Prancis yang dikenal sebagai bapak Paleontologi (studi fosil) tetapi menentang keras teori evolusi?",
          options: ["Charles Darwin", "Jean-Baptiste de Lamarck", "Georges Cuvier", "Alfred Russel Wallace"],
          answer: 2,
          explanation: "Georges Cuvier mengembangkan studi fosil (paleontologi) dan mengamati perbedaan bentuk makhluk hidup di setiap lapisan batuan sedimen, namun ia menentang evolusi dan mendukung paham katastrofisme."
        },
        {
          question: "Mengapa hipotesis mekanisme evolusi yang diusulkan oleh Jean-Baptiste de Lamarck (pewarisan sifat yang diperoleh) dinyatakan keliru?",
          options: [
            "Karena organisme tidak pernah menggunakan organ tubuhnya",
            "Karena perubahan fisik akibat latihan atau lingkungan selama hidup tidak mengubah informasi genetik di sel gamet yang diwariskan",
            "Karena fosil membuktikan bahwa makhluk hidup tidak pernah berubah",
            "Karena teori Lamarck hanya berlaku untuk tumbuhan, bukan hewan"
          ],
          answer: 1,
          explanation: "Sifat yang diperoleh (acquired characteristics) selama hidup (seperti otot membesar karena latihan) tidak mengubah urutan DNA gamet, sehingga tidak dapat diwariskan kepada keturunannya secara genetik."
        },
        {
          question: "Apa pengamatan kunci yang diperoleh Charles Darwin dari burung-burung Finch di Kepulauan Galápagos?",
          options: [
            "Semua burung Finch memiliki warna bulu yang identik",
            "Burung Finch di Galápagos bermigrasi dari benua Eropa",
            "Variasi bentuk paruh burung Finch beradaptasi secara spesifik dengan jenis makanan di pulau tempat tinggal mereka",
            "Burung-burung Finch tersebut tidak memiliki hubungan kekerabatan sama sekali"
          ],
          answer: 3,
          explanation: "Darwin mengamati variasi paruh burung Finch yang terspesialisasi untuk memakan biji, serangga, atau kaktus, menyimpulkan mereka berdiferensiasi secara bertahap dari satu spesies leluhur benua."
        },
        {
          question: "Manakah pernyataan yang paling akurat mengenai unit atau subjek yang mengalami evolusi melalui seleksi alam?",
          options: [
            "Individu tunggal berevolusi selama masa hidupnya",
            "Populasi yang berevolusi dari generasi ke generasi",
            "Ekosistem secara keseluruhan berevolusi secara instan",
            "Hanya gen mati yang mengalami evolusi"
          ],
          answer: 1,
          explanation: "Seleksi alam beraksi pada tingkat individu (siapa yang bertahan dan bereproduksi), namun evolusi diukur sebagai perubahan genetik kumulatif pada tingkat populasi seiring berjalannya waktu."
        },
        {
          question: "Munculnya bakteri MRSA (Methicillin-resistant Staphylococcus aureus) yang kebal terhadap antibiotik membuktikan bahwa:",
          options: [
            "Antibiotik memicu timbulnya mutasi baru untuk resistensi bakteri",
            "Seleksi alam tidak menciptakan sifat baru, melainkan menyeleksi varian resisten yang sudah ada di populasi saat terpapar antibiotik",
            "Staphylococcus aureus adalah bakteri buatan laboratorium modern",
            "Bakteri tersebut berevolusi menjadi virus berbahaya"
          ],
          answer: 1,
          explanation: "Antibiotik tidak menciptakan mutasi resistensi secara sengaja; melainkan, mutasi acak sudah ada dalam populasi bakteri, dan antibiotik bertindak sebagai agen seleksi yang membunuh bakteri rentan dan menyisakan bakteri resisten untuk bereproduksi."
        },
        {
          question: "Mengapa kemiripan antara tupai terbang (North American flying squirrel) dan sugar glider (Australian marsupial) dikategorikan sebagai analogi, bukan homologi?",
          options: [
            "Karena keduanya memiliki struktur tulang sayap yang identik",
            "Karena kemiripan tersebut berevolusi secara konvergen akibat adaptasi terhadap cara hidup meluncur di udara di lingkungan hutan yang serupa, bukan karena garis keturunan leluhur bersama terdekat",
            "Karena mereka hidup di benua yang sama",
            "Karena salah satu dari mereka adalah reptil"
          ],
          answer: 1,
          explanation: "Kemiripan analog terjadi akibat evolusi konvergen. Sugar glider (marsupial/mamalia berkantung) dan tupai terbang (eutheria/mamalia berplasenta) berkerabat jauh, namun beradaptasi secara independen terhadap relung ekologi meluncur yang serupa."
        }
      ]
    },
    {
      id: "phylogeny",
      title: "Filogeni & Pohon Kehidupan",
      originalTitle: "Phylogeny and the Tree of Life",
      color: "var(--theme-purple)",
      colorHex: "#A855F7",
      gradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
      summary: [
        {
          title: "Pengantar Filogeni & Sistematika",
          content: "Spesies legless lizard (kadal tanpa kaki) tampak mirip dengan ular, tetapi keduanya berevolusi dari garis keturunan kadal berkaki yang berbeda secara independen. Ini merupakan contoh evolusi konvergen. **Filogeni** adalah sejarah evolusi suatu spesies atau kelompok spesies yang saling berkerabat. Disiplin ilmu **Sistematika** bertanggung jawab untuk mengklasifikasikan organisme dan menentukan hubungan evolusioner mereka menggunakan data fosil, morfologi, genetik, dan biokimia."
        },
        {
          title: "Taksonomi & Tata Nama Binomial",
          content: "<b>Taksonomi</b> adalah cabang ilmu yang mengidentifikasi, menamai, dan mengelompokkan organisme. Carolus Linnaeus (abad ke-18) memublikasikan sistem penamaan makhluk hidup yang masih digunakan hingga saat ini:<br><ul><li><b>Binomial Nomenclature (Tata Nama Binomial)</b>: Nama ilmiah terdiri dari dua bagian. Bagian pertama adalah <b>Genus</b> (diawali huruf kapital), dan bagian kedua adalah <b>Spesifik Epithet</b> (huruf kecil). Seluruh nama ilmiah dicetak miring (atau digarisbawahi). Contoh: <i>Homo sapiens</i>.</li><li><b>Klasifikasi Hierarkis</b>: Pengelompokan spesies ke dalam kategori yang semakin luas. Urutan tingkatan dari terkecil (paling spesifik) ke terbesar (paling inklusif): Spesies → Genus → Famili → Ordo → Kelas → Filum → Kingdom → Domain. Named unit pada tingkat mana pun disebut <b>Takson (Taxon)</b>.</li></ul>"
        },
        {
          title: "Membaca Pohon Filogenetik",
          content: "Hubungan evolusi direpresentasikan dalam diagram bercabang bernama **Pohon Filogenetik (Phylogenetic Tree)**. Hubungan ini merupakan hipotesis:<br><ul><li><b>Branch Point (Titik Cabang)</b>: Mewakili divergensi (pemisahan) dua garis keturunan evolusioner dari satu leluhur bersama.</li><li><b>Sister Taxa</b>: Kelompok organisme yang berbagi leluhur bersama langsung yang tidak dibagi dengan kelompok lain.</li><li><b>Rotasi Cabang</b>: Cabang-cabang pohon dapat diputar pada titik percabangan tanpa mengubah hubungan kekerabatan yang digambarkan. Urutan takson pada ujung cabang tidak menunjukkan urutan evolusi dari kiri ke kanan.</li></ul>Pohon filogenetik hanya menunjukkan pola kekerabatan leluhur bersama, bukan kemiripan morfologis mutlak."
        },
        {
          title: "Kladistika, Karakter Ancestral & Derived",
          content: "Dalam sistematika, metode **Kladistika (Cladistics)** mengelompokkan organisme berdasarkan nenek moyang bersama. Kelompok ini disebut **Klad (Clade)**. Suatu klad harus bersifat:<br><ul><li><b>Monofiletik (Monophyletic)</b>: Terdiri atas satu spesies leluhur dan <i>semua</i> keturunannya (klad sejati).</li><li><b>Parafiletik (Paraphyletic)</b>: Terdiri atas spesies leluhur dan <i>sebagian</i> (tidak semua) keturunannya.</li><li><b>Polifiletik (Polyphyletic)</b>: Terdiri atas spesies dengan nenek moyang yang berbeda, tanpa menyertakan nenek moyang bersama terdekat mereka.</li></ul>Karakter pembeda dibagi menjadi dua:<br><ul><li><b>Shared Ancestral Character (Karakter Leluhur Bersama)</b>: Karakter yang berasal dari nenek moyang takson tersebut (misal: tulang belakang pada mamalia).</li><li><b>Shared Derived Character (Karakter Turunan Bersama)</b>: Kebaruan evolusioner unik yang hanya dimiliki oleh klad tertentu (misal: rambut pada mamalia, yang tidak dimiliki leluhur vertebrata lain).</li></ul>Untuk menentukan hubungan, peneliti membandingkan <b>Ingroup</b> (spesies yang diteliti) dengan <b>Outgroup</b> (spesies kerabat dekat di luar ingroup)."
        },
        {
          title: "Parsimoni Maksimum & Jam Molekuler",
          content: "Dalam menyusun pohon filogenetik berdasarkan data genetik yang melimpah, ilmuwan menerapkan prinsip **Parsimoni Maksimum (Maximum Parsimony)**. Parsimoni berasumsi bahwa pohon yang paling mungkin adalah pohon yang membutuhkan peristiwa evolusioner (atau mutasi basa DNA) paling sedikit.<br><br>**Jam Molekuler (Molecular Clock)** adalah pendekatan yang menggunakan laju mutasi gen tertentu yang konstan untuk memperkirakan waktu mutlak terjadinya divergensi evolusioner. Jumlah substitusi nukleotida diasumsikan sebanding dengan waktu sejak berpisah dari leluhur bersama. Kalibrasi dilakukan dengan data fosil. Contoh aplikasinya adalah menentukan asal-usul penyebaran virus HIV-1 strain M pada manusia, yang diperkirakan pertama kali menular sekitar tahun 1910–1930 dari simpanse."
        },
        {
          title: "Tiga Domain & Transfer Gen Horizontal",
          content: "Sistem klasifikasi berkembang dari lima kingdom menjadi sistem **Tiga Domain**: <b>Bacteria</b> (prokariota), <b>Archaea</b> (prokariota penyuka lingkungan ekstrem), dan <b>Eukarya</b> (semua eukariota). Data RNA ribosom (rRNA) menunjukkan Archaea dan Eukarya lebih dekat kekerabatannya satu sama lain dibanding dengan Bacteria.<br><br>Namun, sejarah awal kehidupan tidak sesederhana pohon bercabang tunggal karena adanya **Transfer Gen Horizontal (Horizontal Gene Transfer / HGT)**. HGT adalah perpindahan gen antar genom spesies yang berbeda (melalui pertukaran plasmid/virus, fusi organisme). Proses ini membuat dasar pohon kehidupan tampak seperti jaring kusut (<i>tangled web of life</i>)."
        }
      ],
      flashcards: [
        { term: "Filogeni", definition: "Sejarah evolusi suatu spesies atau kelompok organisme yang berkerabat." },
        { term: "Sistematika", definition: "Disiplin ilmu biologi yang mempelajari keanekaragaman organisme dan hubungan evolusinya." },
        { term: "Takson", definition: "Unit taksonomi pada tingkat hierarki klasifikasi apa pun (seperti genus, famili, ordo)." },
        { term: "Sister Taxa", definition: "Kelompok organisme yang memiliki leluhur bersama terdekat yang tidak dimiliki kelompok lain." },
        { term: "Monofiletik", definition: "Klad sejati yang mencakup satu nenek moyang bersama dan seluruh keturunannya." },
        { term: "Shared Derived Character", definition: "Sifat baru evolusioner yang unik pada klad tertentu dan tidak ditemukan pada nenek moyang kunonya." },
        { term: "Parsimoni Maksimum", definition: "Prinsip memilih pohon filogenetik yang memerlukan jumlah perubahan evolusi paling sedikit." },
        { term: "Horizontal Gene Transfer", definition: "Perpindahan gen secara langsung dari satu organisme ke organisme lain yang bukan keturunannya." }
      ],
      quiz: [
        {
          question: "Menurut tata nama binomial (binomial nomenclature), manakah penulisan nama ilmiah singa yang benar?",
          options: ["panthera Leo", "Panthera leo", "panthera leo", "Panthera Leo"],
          answer: 1,
          explanation: "Nama ilmiah ditulis miring, dengan bagian pertama (Genus) diawali huruf kapital dan bagian kedua (spesifik epithet) diawali huruf kecil seluruhnya."
        },
        {
          question: "Dari kategori hierarki klasifikasi Linnaean berikut, manakah kelompok yang paling inklusif (paling luas cakupannya)?",
          options: ["Famili", "Filum", "Spesies", "Ordo"],
          answer: 1,
          explanation: "Berdasarkan urutan klasifikasi (Spesies → Genus → Famili → Ordo → Kelas → Filum → Kingdom → Domain), Filum merupakan kelompok paling luas di antara opsi yang disediakan."
        },
        {
          question: "Kelompok taksonomi yang terdiri atas satu spesies leluhur beserta SEBAGIAN SAJA dari keturunannya disebut kelompok:",
          options: ["Monofiletik", "Parafiletik", "Polifiletik", "Klad Sejati"],
          answer: 1,
          explanation: "Kelompok parafiletik menyertakan leluhur bersama tetapi mengecualikan beberapa keturunan (misalnya reptil tradisional yang mengecualikan burung)."
        },
        {
          question: "Manakah contoh karakter turunan bersama (shared derived character) pada kelompok mamalia?",
          options: ["Keberadaan tulang belakang (vertebrae)", "Adanya rambut / kelenjar susu", "Memiliki jantung", "Bernapas dengan oksigen"],
          answer: 1,
          explanation: "Tulang belakang adalah karakter leluhur bersama (semua vertebrata punya), sedangkan rambut dan kelenjar susu adalah kebaruan evolusi (derived character) yang hanya dimiliki oleh klad mamalia."
        },
        {
          question: "Apa tujuan utama penggunaan prinsip Parsimoni Maksimum dalam rekonstruksi pohon kekerabatan?",
          options: [
            "Menghasilkan pohon filogenetik dengan cabang terpanjang",
            "Memilih pohon filogenetik yang membutuhkan jumlah peristiwa evolusioner (mutasi basa DNA) paling sedikit",
            "Membuktikan bahwa semua organisme hidup tidak berkerabat",
            "Mengabaikan data sekuensing DNA dan hanya menggunakan data fosil"
          ],
          answer: 1,
          explanation: "Parsimoni maksimum (pisau cukur Occam) berasumsi bahwa penjelasan sederhana dengan perubahan mutasi seminimal mungkin adalah hipotesis pohon yang paling mendekati kebenaran."
        },
        {
          question: "Mengapa transfer gen horizontal (HGT) membuat model pohon kehidupan awal berupa jaring kusut (tangled web)?",
          options: [
            "Karena bakteri tidak bereproduksi secara seksual",
            "Karena HGT menyebabkan mutasi genetik acak menjadi berhenti",
            "Karena gen berpindah secara horizontal antar genom spesies yang berbeda (bahkan antar domain) melalui virus atau plasmid, mengaburkan garis keturunan vertikal murni",
            "Karena pohon kehidupan hanya berlaku untuk hewan kompleks"
          ],
          answer: 2,
          explanation: "HGT mentransfer gen secara horizontal antar domain (seperti bakteri ke archaea/eukariota), bukan secara vertikal (induk ke anak saja), sehingga awal kehidupan lebih menyerupai jaring bercabang dibanding pohon tunggal."
        }
      ]
    },
    {
      id: "communities",
      title: "Komunitas Ekologi",
      originalTitle: "Ecological Communities",
      color: "var(--theme-crimson)",
      colorHex: "#EF4444",
      gradient: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
      summary: [
        {
          title: "Definisi & Interaksi Interspesifik",
          content: "Komunitas biologis adalah kumpulan populasi dari spesies-spesies berbeda yang hidup cukup dekat untuk dapat berinteraksi satu sama lain. Hubungan antar spesies ini disebut **Interspecific Interactions (Interaksi Interspesifik)**. Interaksi dikelompokkan berdasarkan efeknya terhadap kelangsungan hidup dan reproduksi individu yang berinteraksi: efek positif (+), efek negatif (-), atau netral/tidak berefek (0)."
        },
        {
          title: "Kompetisi & Eksklusi Kompetitif",
          content: "<b>Kompetisi Interspesifik (- / -)</b> terjadi ketika individu dari spesies yang berbeda bersaing memperebutkan sumber daya pembatas yang sama (misalnya air atau zat hara tanah). Spesies tidak bersaing untuk sumber daya yang melimpah (seperti oksigen di darat).<br><ul><li><b>Prinsip Eksklusi Kompetitif (Competitive Exclusion)</b>: Menyatakan bahwa dua spesies yang bersaing memperebutkan sumber daya pembatas yang sama tidak dapat hidup berdampingan secara permanen di tempat yang sama. Kompetisi kuat akan menyebabkan eliminasi lokal spesies kompetitor yang inferior (misal: <i>Paramecium aurelia</i> menyingkirkan <i>Paramecium caudatum</i> hingga punah di kultur bersama).</li><li><b>Relung Ekologi (Ecological Niche)</b>: Kumpulan sumber daya biotik dan abiotik spesifik yang digunakan oleh suatu organisme. Spesies serupa dapat berdampingan jika relungnya berbeda akibat <b>Resource Partitioning (Pembagian Sumber Daya)</b>.</li><li><b>Character Displacement</b>: Kecenderungan sifat-sifat untuk lebih memencar pada populasi simpatrik (hidup bersama) daripada alopatrik (hidup terpisah) sebagai bukti kompetisi masa lalu.</li></ul>"
        },
        {
          title: "Eksploitasi: Predasi, Herbivori & Parasitisme",
          content: "<b>Eksploitasi (+ / -)</b> adalah interaksi di mana satu spesies mendapat untung dengan memangsa atau merugikan spesies lain:<br><ul><li><b>Predasi (+ / -)</b>: Predator membunuh dan memakan mangsa. Mangsa berevolusi memunculkan adaptasi pertahanan: pertahanan mekanis (duri), kimiawi (racun), <b>Cryptic Coloration</b> (kamuflase untuk menyatu dengan lingkungan), <b>Aposematic Coloration</b> (warna peringatan terang pada hewan beracun), dan <b>Batesian Mimicry</b> (spesies tidak berbahaya meniru visual spesies berbahaya).</li><li><b>Herbivori (+ / -)</b>: Herbivora memakan bagian tumbuhan atau alga, merusak tetapi umumnya tidak sampai membunuhnya. Sebagian besar herbivora adalah invertebrata kecil.</li><li><b>Parasitisme (+ / -)</b>: Parasit mengambil nutrisi dari tubuh inang. Dibedakan menjadi <b>Endoparasit</b> (hidup di dalam tubuh inang, misal cacing pita) dan <b>Ektoparasit</b> (hidup di permukaan luar inang, misal kutu).</li></ul>"
        },
        {
          title: "Interaksi Positif: Mutualisme & Commensalism",
          content: "<b>Interaksi Positif</b> adalah hubungan (+ / +) atau (+ / 0) di mana minimal salah satu spesies diuntungkan dan tidak ada yang dirugikan:<br><ul><li><b>Mutualisme (+ / +)</b>: Interaksi yang menguntungkan kedua belah pihak. Dapat bersifat <i>obligat</i> (spesies tidak dapat hidup tanpa pasangannya, contoh hubungan semut pseudomyrmex dan pohon akasia) atau <i>fakultatif</i> (kedua spesies dapat bertahan hidup sendiri-sendiri).</li><li><b>Commensalism (+ / 0)</b>: Interaksi yang menguntungkan satu spesies tetapi tidak memengaruhi (tidak merugikan/membantu) spesies lainnya. Contoh: burung kuntul kerbau memakan serangga yang terusir dari rerumputan akibat injakan kaki kerbau afrika.</li></ul>"
        },
        {
          title: "Keanekaragaman, Struktur Trofik & Spesies Kunci",
          content: "Keanekaragaman spesies memiliki dua komponen utama: **Species Richness (Kekayaan Spesies)** (jumlah total spesies berbeda) dan **Relative Abundance (Kelimpahan Relatif)** (proporsi masing-masing spesies). Indeks keanekaragaman yang umum digunakan adalah Indeks Shannon (H). Komunitas dengan keanekaragaman tinggi terbukti lebih produktif, lebih stabil, lebih tahan terhadap stres lingkungan, dan lebih resisten terhadap **Spesies Invasif**.<br><br>**Struktur Trofik** adalah hubungan makan-memakan dalam komunitas (tingkat trofik). Terdiri dari produsen primer hingga karnivora tingkat atas. Kelompok rantai makanan yang saling berhubungan membentuk **Jaring-Jaring Makanan (Food Web)**.<br><br>Spesies yang berdampak besar pada komunitas:<br><ul><li><b>Foundation Species</b>: Berdampak besar karena ukurannya yang besar atau jumlahnya yang sangat banyak (misal pohon).</li><li><b>Keystone Species (Spesies Kunci)</b>: Mengontrol struktur komunitas secara kuat melalui peran ekologisnya yang krusial, bukan karena jumlahnya (misal bintang laut <i>Pisaster</i>).</li><li><b>Ecosystem Engineers</b>: Mengubah lingkungan fisik secara langsung (misal berang-berang yang membangun bendungan air).</li></ul>"
        },
        {
          title: "Gangguan, Suksesi & Dampak Manusia",
          content: "Gangguan (seperti badai, kebakaran, aktivitas manusia) mencegah komunitas mencapai keseimbangan konstan (model non-equilibrium). **Intermediate Disturbance Hypothesis** menyatakan bahwa tingkat gangguan sedang mendorong keanekaragaman spesies tertinggi. Gangguan tinggi menyapu bersih spesies lambat tumbuh, sedangkan gangguan rendah memicu dominansi spesies kompetitif kuat.<br><br>**Suksesi Ekologis** adalah perubahan komposisi spesies secara bertahap setelah gangguan besar:<br><ul><li><b>Suksesi Primer</b>: Terjadi di area yang awalnya tidak memiliki kehidupan dan tidak ada tanah terbentuk (misal pulau vulkanik baru, bekas gletser).</li><li><b>Suksesi Sekunder</b>: Terjadi di area di mana gangguan menghancurkan komunitas tetapi membiarkan tanah tetap utuh (misal pasca kebakaran hutan).</li></ul>Aktivitas manusia merupakan agen gangguan terkuat di bumi yang menurunkan keanekaragaman hayati. Penyakit juga memengaruhi ekosistem, di mana 3/4 penyakit baru manusia disebabkan oleh **Patogen Zoonosis** yang berpindah dari hewan melalui **Vektor** (seperti kutu atau nyamuk). Transportasi manusia global mempercepat penyebaran penyakit ini (contoh COVID-19)."
        }
      ],
      flashcards: [
        { term: "Relung Ekologi", definition: "Seluruh kebutuhan biotik dan abiotik serta peran suatu organisme dalam lingkungan hidupnya." },
        { term: "Eksklusi Kompetitif", definition: "Prinsip bahwa dua spesies dengan relung identik tidak dapat hidup bersama karena kompetitor lemah akan punah secara lokal." },
        { term: "Batesian Mimicry", definition: "Adaptasi di mana spesies yang tidak berbahaya meniru pola visual atau warna peringatan spesies lain yang berbahaya." },
        { term: "Aposematic Coloration", definition: "Warna peringatan yang mencolok dan terang pada hewan beracun untuk memperingatkan predator." },
        { term: "Mutualisme Obligat", definition: "Hubungan timbal balik yang sangat erat di mana kedua spesies tidak dapat bertahan hidup tanpa satu sama lain." },
        { term: "Spesies Kunci", definition: "Spesies yang memiliki pengaruh besar pada struktur komunitas melalui peran ekologisnya meskipun kelimpahannya kecil." },
        { term: "Suksesi Primer", definition: "Proses kolonisasi makhluk hidup yang dimulai dari area steril tanpa tanah sama sekali." },
        { term: "Patogen Zoonosis", definition: "Mikroorganisme atau virus penyebab penyakit yang ditularkan dari hewan ke manusia." }
      ],
      quiz: [
        {
          question: "Dua spesies protozoa Paramecium aurelia dan Paramecium caudatum ditumbuhkan bersama dalam satu kultur media. Setelah beberapa hari, Paramecium caudatum punah secara lokal. Fenomena ini membuktikan prinsip:",
          options: [
            "Suksesi Ekologis",
            "Eksklusi Kompetitif (Competitive Exclusion)",
            "Mutualisme Fakultatif",
            "Kelebihan Kapasitas Dukung"
          ],
          answer: 1,
          explanation: "Berdasarkan prinsip eksklusi kompetitif, dua spesies yang bersaing memperebutkan sumber daya terbatas yang sama tidak dapat berdampingan secara permanen karena salah satunya akan tersingkir secara lokal."
        },
        {
          question: "Manakah di bawah ini yang merupakan contoh dari Batesian Mimicry?",
          options: [
            "Kadal yang berubah warna menyerupai daun kering di sekitarnya",
            "Ulat ngengat yang tidak berbahaya meniru bentuk kepala ular berbisa untuk menakuti burung predator",
            "Katak beracun yang memiliki warna kulit merah terang mencolok",
            "Semut yang saling bekerja sama memotong daun pohon akasia"
          ],
          answer: 1,
          explanation: "Batesian Mimicry terjadi ketika spesies yang tidak berbahaya (ulat ngengat) meniru penampilan spesies berbahaya (ular berbisa) agar terhindar dari predator."
        },
        {
          question: "Apa perbedaan mendasar antara spesies kunci (keystone species) dengan spesies fondasi (foundation species)?",
          options: [
            "Spesies kunci mengubah lingkungan fisik, sedangkan spesies fondasi memakan semua produsen",
            "Spesies fondasi memicu kepunahan massal, sedangkan spesies kunci memperbaikinya",
            "Spesies fondasi berdampak besar karena ukuran fisik atau kelimpahan populasinya yang besar, sedangkan spesies kunci berdampak besar melalui peran ekologis pentingnya meskipun jumlahnya sedikit",
            "Spesies kunci selalu berupa produsen primer, sedangkan spesies fondasi adalah predator puncak"
          ],
          answer: 2,
          explanation: "Spesies fondasi (seperti pohon besar di hutan) memengaruhi komunitas karena kelimpahan/biomassa raksasanya. Spesies kunci (seperti bintang laut Pisaster) memiliki dampak besar yang tidak sebanding dengan kelimpahan fisiknya melainkan melalui peran interaksinya."
        },
        {
          question: "Menurut Hipotesis Gangguan Menengah (Intermediate Disturbance Hypothesis), keanekaragaman spesies tertinggi dalam suatu komunitas dicapai pada saat:",
          options: [
            "Gangguan lingkungan hampir tidak pernah terjadi sama sekali",
            "Tingkat gangguan lingkungan terjadi pada frekuensi dan intensitas sedang (menengah)",
            "Terjadi bencana alam skala besar secara terus menerus",
            "Spesies dominan menyingkirkan semua spesies lemah"
          ],
          answer: 1,
          explanation: "Gangguan tingkat sedang membuka ruang bagi spesies baru untuk berkolonisasi tanpa menghilangkan spesies lambat-tumbuh, mencegah dominansi penuh oleh spesies kompetitor terkuat."
        },
        {
          question: "Suksesi ekologis yang dimulai di atas bebatuan steril akibat letusan gunung berapi atau mundurnya gletser tanpa adanya lapisan tanah dikategorikan sebagai:",
          options: ["Suksesi Tersier", "Suksesi Sekunder", "Suksesi Klimaks", "Suksesi Primer"],
          answer: 3,
          explanation: "Suksesi primer dimulai di area yang benar-benar steril dan belum terbentuk tanah sama sekali. Suksesi sekunder dimulai di area yang terganggu namun tanahnya masih tersisa."
        },
        {
          question: "Apa peran 'vektor' dalam konteks ekologi penyakit zoonosis?",
          options: [
            "Vektor adalah spesies inang terakhir yang kebal terhadap semua penyakit",
            "Vektor adalah spesies perantara (seperti ticks/kutu atau nyamuk) yang mentransfer patogen dari satu hewan ke manusia",
            "Vektor adalah zat kimia beracun yang merusak rantai makanan",
            "Vektor adalah alat ukur penyebaran populasi burung"
          ],
          answer: 1,
          explanation: "Zoonosis menyebar dari hewan ke manusia. Penyebaran ini sering kali membutuhkan vektor, yaitu organisme perantara (biasanya parasit ektoparasit seperti tick, nyamuk, atau kutu) yang membawa patogen tersebut."
        }
      ]
    },
    {
      id: "ecosystems",
      title: "Ekosistem & Aliran Energi",
      originalTitle: "Ecosystems and Energy",
      color: "var(--theme-lime)",
      colorHex: "#84CC16",
      gradient: "linear-gradient(135deg, #84CC16 0%, #65A30D 100%)",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>`,
      summary: [
        {
          title: "Pengantar Ekosistem & Hukum Termodinamika",
          content: "Ekosistem terdiri atas seluruh organisme yang hidup dalam suatu komunitas beserta faktor-faktor abiotik yang berinteraksi dengan mereka. Ekosistem memiliki dua proses darurat utama: **Aliran Energi** dan **Siklus Kimiawi**. Energi mengalir melalui ekosistem (masuk dari matahari dan akhirnya dibuang sebagai panas), sedangkan unsur-unsur kimia berputar (didaur ulang) di dalamnya.<br><br>Hukum fisika berlaku pada ekosistem:<br><ul><li><b>Hukum I Termodinamika</b>: Energi tidak dapat diciptakan atau dimusnahkan, hanya dapat diubah bentuknya. Energi matahari masuk diubah menjadi energi kimia oleh produsen, lalu dibuang sebagai panas.</li><li><b>Hukum II Termodinamika</b>: Setiap pertukaran energi meningkatkan entropi alam semesta. Konversi energi tidak efisien; sebagian energi selalu terdisipasi menjadi panas. Karena itu, bumi membutuhkan input energi matahari secara terus menerus.</li><li><b>Hukum Kekekalan Massa</b>: Materi tidak dapat diciptakan atau dimusnahkan. Unsur-unsur kimia terus didaur ulang secara biogeokimia."
        },
        {
          title: "Tingkat Trofik & Dekomposisi",
          content: "Spesies dikelompokkan ke dalam tingkat trofik berdasarkan hubungan makannya:<br><ul><li><b>Produsen Primer (Autotrof)</b>: Membangun molekul organik dari sumber anorganik menggunakan energi cahaya (fotosintesis) atau energi kimia (kemosintesis pada ventilasi laut dalam).</li><li><b>Konsumen Primer</b>: Herbivora yang memakan produsen primer.</li><li><b>Konsumen Sekunder</b>: Karnivora yang memakan konsumen primer.</li><li><b>Konsumen Tersier</b>: Karnivora yang memakan karnivora lain.</li><li><b>Detritivor / Dekomposer</b>: Konsumen yang memperoleh energi dari <b>Detritus</b> (bahan organik non-hidup/sampah biologis). Diperankan penting oleh fungi dan prokariota. Pembusukan oleh dekomposer menghubungkan seluruh tingkat trofik karena dekomposer melepaskan unsur mineral kembali ke tanah untuk diserap produsen.</li></ul>"
        },
        {
          title: "Produktivitas Primer & Anggaran Energi Global",
          content: "<b>Produktivitas Primer</b> adalah jumlah energi cahaya yang dikonversi menjadi energi kimia oleh autotrof selama periode waktu tertentu. Total produksi fotosintesis ini menetapkan 'spending limit' (batas anggaran) energi ekosistem.<br><ul><li>Hanya sekitar 1% dari cahaya tampak yang mengenai organisme fotosintetik yang berhasil diubah menjadi energi kimia.</li><li><b>Gross Primary Production (GPP)</b>: Total produksi primer kotor, yaitu jumlah energi cahaya yang diubah menjadi energi kimia per satuan waktu.</li><li><b>Net Primary Production (NPP)</b>: Produksi primer bersih, yaitu GPP dikurangi energi yang digunakan produsen untuk respirasi autotrof ($R_a$). NPP menunjukkan penambahan biomassa baru per waktu yang tersedia bagi konsumen.</li><li><b>Net Ecosystem Production (NEP)</b>: Ukuran akumulasi biomassa total ekosistem, yaitu GPP dikurangi respirasi total seluruh organisme ($R_t$) baik autotrof maupun heterotrof.</li></ul>"
        },
        {
          title: "Faktor Pembatas Produktivitas",
          content: "Faktor pembatas produktivitas berbeda di tiap ekosistem:<br><ul><li><b>Ekosistem Akuatik</b>: Dibatasi oleh kedalaman penetrasi cahaya di zona fotik (50% cahaya diserap di 15m pertama). Nutrien pembatas (limiting nutrient) adalah faktor utama yang menghambat produksi jika jumlahnya sedikit. **Nitrogen (N)** dan **Fosfor (P)** adalah nutrien pembatas paling umum. Di Laut Sargasso, besi (Fe) terbukti menjadi zat pembatas utama yang unik. <b>Eutrofikasi</b> terjadi ketika limpasan nutrien berlebih memicu ledakan pertumbuhan produsen primer akuatik (alga), yang ketika mati akan didekomposisi dan menghabiskan oksigen terlarut dalam air.</li><li><b>Ekosistem Terestrial</b>: Pada skala global, suhu dan kelembaban merupakan faktor pengontrol utama. NPP meningkat seiring bertambahnya curah hujan tahunan dan suhu. Di tanah, Nitrogen dan Fosfor adalah nutrien pembatas pertumbuhan tanaman yang paling umum.</li></ul>"
        },
        {
          title: "Efisiensi Transfer Energi (Aturan 10%)",
          content: "Energi kimia makanan yang diubah menjadi biomassa baru konsumen disebut <b>Produksi Sekunder</b>. **Efisiensi Produksi** adalah persentase energi makanan terasimilasi yang digunakan untuk pertumbuhan dan reproduksi:<br><div class='formula'>Efisiensi Produksi = (Net Secondary Production / Asimilasi Makanan) × 100%</div>Mamalia dan burung memiliki efisiensi sangat rendah (1-3%) karena banyak energi terbuang untuk menjaga suhu tubuh (endoterm), sedangkan serangga dan mikroba memiliki efisiensi tinggi (~40%).<br><br>**Efisiensi Trofik** adalah persentase energi yang ditransfer dari satu tingkat trofik ke tingkat berikutnya, yang rata-rata hanya berkisar **10%** (sisanya hilang melalui feses, respirasi, atau tidak termakan). Akibatnya, diagram piramida energi mengerucut tajam, membatasi jumlah tingkat konsumen di puncak jaring makanan."
        },
        {
          title: "Siklus Biogeokimia & Ekologi Restorasi",
          content: "Siklus nutrien disebut **Siklus Biogeokimia** karena melibatkan komponen biotik (organisme) dan abiotik (geologi/kimia). Siklus air, karbon, dan nitrogen bersifat global, sedangkan siklus fosfor bersifat lokal.<br><br>Studi jangka panjang di <b>Hubbard Brook Experimental Forest</b> membuktikan pentingnya vegetasi dalam mengontrol siklus nutrien. Lembah yang digunduli hutannya menunjukkan peningkatan aliran air dan kehilangan mineral (seperti nitrat) hingga puluhan kali lipat karena tidak ada tanaman yang menahan nutrien di tanah.<br><br>**Ekologi Restorasi** berupaya memulihkan ekosistem yang rusak:<br><ul><li><b>Bioremediasi</b>: Menggunakan organisme (bakteri, jamur, tanaman) untuk mendetoksifikasi racun lingkungan (misal bakteri <i>Shewanella oneidensis</i> mereduksi uranium terlarut menjadi bentuk tidak larut).</li><li><b>Biological Augmentation</b>: Menggunakan organisme untuk menambahkan bahan esensial yang hilang ke ekosistem yang rusak (misalnya menanam tanaman lupin penambat nitrogen atau menambahkan mikoriza).</li></ul>"
        }
      ],
      flashcards: [
        { term: "Dekomposer", definition: "Organisme (seperti bakteri dan jamur) yang memecah bahan organik mati untuk membebaskan unsur hara." },
        { term: "Detritus", definition: "Bahan organik mati yang tidak lagi hidup, seperti guguran daun, bangkai hewan, dan feses." },
        { term: "NPP", definition: "Net Primary Production; energi kimia baru yang disimpan produsen setelah dikurangi energi untuk respirasi mereka sendiri." },
        { term: "Eutrofikasi", definition: "Pencemaran air akibat akumulasi nutrien berlebih yang memicu pertumbuhan alga subur dan menurunkan kadar oksigen." },
        { term: "Efisiensi Trofik", definition: "Persentase produksi energi yang berhasil ditransfer dari satu tingkat trofik ke tingkat berikutnya (rata-rata 10%)." },
        { term: "Carbon Sink", definition: "Ekosistem yang menyerap karbon dioksida dari atmosfer lebih banyak daripada yang dilepaskannya (NEP > 0)." },
        { term: "Bioremediasi", definition: "Teknik pemulihan lingkungan menggunakan organisme hidup untuk menyerap atau menguraikan zat pencemar beracun." },
        { term: "Biological Augmentation", definition: "Teknik restorasi dengan menambahkan organisme tertentu untuk menyuplai nutrisi atau zat esensial yang hilang." }
      ],
      quiz: [
        {
          question: "Mengapa aliran energi dalam ekosistem digambarkan mengalir searah (flow) sedangkan materi digambarkan bersiklus (cycle)?",
          options: [
            "Energi di bumi tidak terbatas sedangkan materi sangat terbatas",
            "Energi masuk ke ekosistem dari matahari dan akhirnya dibuang ke luar angkasa sebagai panas, sedangkan materi (unsur kimia) didaur ulang terus menerus dalam sistem tertutup bumi",
            "Materi mengalir keluar dari bumi sedangkan energi tetap diam di dalam tanah",
            "Hukum termodinamika hanya berlaku untuk energi, bukan materi"
          ],
          answer: 1,
          explanation: "Energi tidak dapat didaur ulang dan harus terus disuplai dari matahari karena selalu terdisipasi sebagai panas di setiap tingkat trofik. Materi (seperti karbon dan nitrogen) terus-menerus didaur ulang melalui siklus biogeokimia."
        },
        {
          question: "Apakah yang dimaksud dengan Net Primary Production (NPP) dalam suatu ekosistem?",
          options: [
            "Total seluruh energi cahaya yang diserap oleh tumbuhan tanpa dikurangi apa pun",
            "Jumlah energi kimia yang digunakan oleh konsumen untuk melakukan respirasi",
            "Gross Primary Production (GPP) dikurangi energi yang digunakan oleh produsen primer untuk respirasi seluler autotrof (Ra)",
            "Jumlah biomassa total yang dihasilkan oleh predator puncak"
          ],
          answer: 2,
          explanation: "NPP mewakili akumulasi biomassa kering baru yang ditimbun oleh produsen primer (tumbuhan) yang benar-benar tersedia untuk dimakan oleh tingkat trofik konsumen berikutnya (NPP = GPP - Ra)."
        },
        {
          question: "Dalam eksperimen pengayaan nutrien di Laut Sargasso (Menzel & Ryther, 1961), penambahan kombinasi nutrien manakah yang memicu lonjakan produktivitas primer hingga hampir 13 kali lipat?",
          options: [
            "Nitrogen dan Fosfor saja",
            "Nitrogen + Fosfor + Logam besi (Fe)",
            "Besi murni tanpa garam nitrogen",
            "Air tawar murni"
          ],
          answer: 1,
          explanation: "Data eksperimen menunjukkan bahwa penambahan Nitrogen + Fosfor + Besi (Fe) meningkatkan relatif serapan karbon-14 (indikator produksi primer) menjadi 12.90 (dibandingkan kontrol 1.00), membuktikan besi merupakan mikronutrien pembatas kritis di wilayah tersebut."
        },
        {
          question: "Sebuah ekosistem padang rumput menerima 10.000 Joule energi pada tingkat produsen primer. Berdasarkan rata-rata efisiensi trofik 10%, berapakah energi yang tersedia pada tingkat konsumen sekunder?",
          options: ["1.000 Joule", "100 Joule", "10 Joule", "1 Joule"],
          answer: 1,
          explanation: "Tingkat trofik: Produsen (10.000 J) → Konsumen Primer/Herbivora (10% dari 10.000 = 1.000 J) → Konsumen Sekunder/Karnivora kecil (10% dari 1.000 = 100 J)."
        },
        {
          question: "Eksperimen penggundulan hutan skala besar di Hubbard Brook Experimental Forest menunjukkan bahwa:",
          options: [
            "Hutan yang gundul memiliki suhu udara yang lebih dingin",
            "Jumlah nutrien mineral yang meninggalkan ekosistem meningkat tajam (mengalami pencucian/leaching) pada wilayah yang dideforestasi karena hilangnya vegetasi pengontrol",
            "Tumbuhan tidak memengaruhi mineral tanah sama sekali",
            "Restorasi hutan tidak membutuhkan penanaman pohon baru"
          ],
          answer: 1,
          explanation: "Studi Hubbard Brook membuktikan bahwa vegetasi bertindak sebagai penahan air dan mineral tanah. Ketika pohon ditebang, limpasan air meningkat dan nutrien (seperti nitrat) larut keluar dari tanah menuju sungai dengan kadar sangat tinggi."
        },
        {
          question: "Apakah perbedaan antara bioremediasi dan biological augmentation dalam ekologi restorasi?",
          options: [
            "Bioremediasi digunakan untuk ekosistem laut, sedangkan biological augmentation untuk ekosistem darat",
            "Bioremediasi menggunakan organisme untuk mendetoksifikasi racun lingkungan, sedangkan biological augmentation menggunakan organisme untuk menambahkan material esensial yang hilang",
            "Bioremediasi menambah jumlah spesies asing, sedangkan biological augmentation menghapusnya",
            "Keduanya tidak memiliki perbedaan dan merupakan istilah yang identik"
          ],
          answer: 1,
          explanation: "Bioremediasi bertujuan mendetoksifikasi lingkungan tercemar (membersihkan racun/polutan). Biological augmentation bertujuan menambahkan nutrisi atau bahan penting (seperti nitrogen oleh tanaman lupin atau mikoriza untuk tanaman menyerap hara) ke tanah yang rusak."
        }
      ]
    }
  ],
  glossary: [
    { term: "ATP", definition: "Adenosine Triphosphate; molekul pembawa energi utama di dalam sel makhluk hidup.", chapterId: "respiration" },
    { term: "NAD⁺", definition: "Koenzim pembawa elektron pembawa ion hidrogen dalam reaksi redoks respirasi seluler.", chapterId: "respiration" },
    { term: "FADH₂", definition: "Molekul pembawa elektron berenergi tinggi yang dihasilkan dalam siklus Krebs.", chapterId: "respiration" },
    { term: "Kemiosmosis", definition: "Penggandengan gradien konsentrasi ion hidrogen (H⁺) melintasi membran dengan sintesis ATP.", chapterId: "respiration" },
    { term: "Laktat", definition: "Produk akhir asam hasil fermentasi asam laktat dari reduksi piruvat saat minim oksigen.", chapterId: "respiration" },
    
    { term: "Kromosom", definition: "Struktur pembawa gen yang terdiri atas kromatin padat di dalam inti sel eukariota.", chapterId: "cellcycle" },
    { term: "Kromatin", definition: "Kompleks heliks ganda DNA dan protein histon penyusun kromosom.", chapterId: "cellcycle" },
    { term: "Kinetokor", definition: "Struktur protein pada sentromer tempat melekatnya serat spindel mikrotubulus.", chapterId: "cellcycle" },
    { term: "Sitokinesis", definition: "Tahap pembelahan sitoplasma sel induk menghasilkan dua sel anakan terpisah.", chapterId: "cellcycle" },
    { term: "Benign Tumor", definition: "Massa sel abnormal yang terlokalisasi pada jaringan asli tanpa menyebar ke organ lain.", chapterId: "cellcycle" },
    { term: "Metastasis", definition: "Penyebaran sel kanker dari organ asal ke bagian tubuh lain lewat pembuluh darah.", chapterId: "cellcycle" },
    
    { term: "Seleksi Alam", definition: "Mekanisme evolusi di mana sifat bawaan yang mendukung kelangsungan hidup diwariskan lebih banyak.", chapterId: "evolution" },
    { term: "Homologi", definition: "Kemiripan sifat atau anatomi akibat pewarisan dari nenek moyang bersama.", chapterId: "evolution" },
    { term: "Evolusi Konvergen", definition: "Evolusi sifat serupa secara independen pada organisme yang tidak berkerabat dekat.", chapterId: "evolution" },
    { term: "MRSA", definition: "Methicillin-Resistant Staphylococcus aureus; strain bakteri berbahaya yang kebal banyak jenis antibiotik.", chapterId: "evolution" },
    { term: "Endemik", definition: "Spesies yang penyebarannya terbatas pada wilayah geografi tertentu saja (misal pulau).", chapterId: "evolution" },
    
    { term: "Filogeni", definition: "Sejarah evolusi dan pola kekerabatan suatu takson makhluk hidup.", chapterId: "phylogeny" },
    { term: "Binomial Nomenclature", definition: "Sistem penamaan ilmiah makhluk hidup yang terdiri atas Genus dan Spesifik Epithet.", chapterId: "phylogeny" },
    { term: "Monofiletik", definition: "Klad sejati yang menyertakan satu leluhur bersama beserta seluruh keturunannya.", chapterId: "phylogeny" },
    { term: "Outgroup", definition: "Spesies berkerabat dekat yang digunakan sebagai pembanding untuk menentukan sifat primitif ingroup.", chapterId: "phylogeny" },
    { term: "Molecular Clock", definition: "Penerapan laju mutasi gen konstan untuk memperkirakan waktu pemisahan evolusi mutlak.", chapterId: "phylogeny" },
    { term: "Transfer Gen Horizontal", definition: "Perpindahan gen antar genom spesies berbeda di luar reproduksi vertikal standar.", chapterId: "phylogeny" },
    
    { term: "Competitive Exclusion", definition: "Prinsip bahwa dua spesies dengan relung identik tidak dapat hidup berdampingan secara permanen.", chapterId: "communities" },
    { term: "Niche", definition: "Relung ekologis; seluruh peran dan sumber daya yang digunakan spesies di habitatnya.", chapterId: "communities" },
    { term: "Batesian Mimicry", definition: "Adaptasi meniru visual spesies berbahaya oleh spesies lain yang tidak berbahaya.", chapterId: "communities" },
    { term: "Keystone Species", definition: "Spesies kunci yang mengontrol kestabilan komunitas meski kelimpahannya relatif kecil.", chapterId: "communities" },
    { term: "Zoonosis", definition: "Penyakit hewan yang dapat menular ke manusia secara langsung maupun via vektor.", chapterId: "communities" },
    
    { term: "GPP", definition: "Gross Primary Production; total energi cahaya yang diubah produsen menjadi energi kimia per waktu.", chapterId: "ecosystems" },
    { term: "NPP", definition: "Net Primary Production; GPP dikurangi energi respirasi produsen (Ra).", chapterId: "ecosystems" },
    { term: "Eutrofikasi", definition: "Ledakan pertumbuhan alga air akibat penumpukan nutrien yang menyerap oksigen air.", chapterId: "ecosystems" },
    { term: "Bioremediasi", definition: "Penggunaan mikroba atau tumbuhan untuk menyerap/menguraikan polutan beracun.", chapterId: "ecosystems" },
    { term: "Augmentasi Biologis", definition: "Penambahan organisme penyedia nutrien penting ke ekosistem yang telah rusak.", chapterId: "ecosystems" }
  ]
};
