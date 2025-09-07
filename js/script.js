let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;

        document.getElementById('totalSlides').textContent = totalSlides;

        function showSlide(n) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (n + totalSlides) % totalSlides;
            slides[currentSlide].classList.add('active');
            document.getElementById('slideNumber').textContent = currentSlide + 1;
            document.getElementById('prevBtn').disabled = currentSlide === 0;
            document.getElementById('nextBtn').disabled = currentSlide === totalSlides - 1;
        }

        function changeSlide(direction) { showSlide(currentSlide + direction); }

        // Navigation clavier
        document.addEventListener('keydown', function(event) {
            if (event.key === 'ArrowLeft') changeSlide(-1);
            if (event.key === 'ArrowRight') changeSlide(1);
        });

        // Fonction interactive LED
        function toggleLED(state) {
            const led = document.getElementById('demoLED');
            if (state === 'on') {
                led.className = 'led led-red';
            } else {
                led.className = 'led led-off';
            }
        }

        // Initialize
        showSlide(0);

        // PDF Download functionality
        function downloadPDF() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.width;
            const pageHeight = doc.internal.pageSize.height;
            const margin = 20;
            const contentWidth = pageWidth - 2 * margin;
            const blueColor = [30, 60, 114];
            const orangeColor = [255, 107, 53];

            const slides_content = [
                {
                    title: "Projet Arduino Uno R3 - Va-et-vient",
                    subtitle: "Présenté par Jean-Claude Lugo",
                    content: ["MODE 83 - Spécialiste du numérique depuis 1990"],
                    isTitle: true
                },
                { title: "Pourquoi je suis devant vous", content: [
                        "• Présentation : Jean-Claude Lugo",
                        "• Formation : Responsable d'Espace de Médiation Numérique",
                        "• Objectif : montrer mes compétences techniques, pédagogiques et de médiation",
                        "• Projet choisi : apprentissage de la logique séquentielle avec Arduino"
                ]},
                { title: "Présentation de l'organisme MODE 83", content: [
                        "• Créé en 1990, spécialisé dans le numérique",
                        "• Formations : développement web, réseaux, médiation numérique",
                        "• Mission : former, accompagner et insérer dans les métiers d'avenir",
                        "• Expertise : Plus de 30 ans d'expérience dans la formation numérique",
                        "• Label : Grande École du Numérique"
                ]},
                { title: "L'Arduino Uno R3", content: [
                        "• Carte électronique open-source",
                        "• Microcontrôleur ATmega328P",
                        "• 14 entrées/sorties numériques, 6 analogiques",
                        "• Points forts : simplicité, accessibilité, pédagogie"
                ]},
                { title: "Outil de simulation : Tinkercad", content: [
                        "• Permet de simuler circuits et codes",
                        "• Réduit les erreurs avant montage réel",
                        "• Idéal pour l'apprentissage et l'autonomie",
                        "• Interface intuitive pour débutants"
                ]},
                { title: "Le projet choisi : Va-et-vient", content: [
                        "Objectif :",
                        "• Bouton 1 (Pin 2) allume la LED",
                        "• Bouton 2 (Pin 3) éteint la LED",
                        "",
                        "Utilité :",
                        "• Comprendre les entrées numériques",
                        "• Application : interrupteur va-et-vient classique"
                ]},
                { title: "Le code Arduino", content: [
                        "Structure du code :",
                        "• Déclaration des broches",
                        "• Setup : configurer entrées/sorties",
                        "• Loop : lire boutons et contrôler LED",
                        "",
                        "Code principal :",
                        "",
                        "const int LED_PIN = 13;",
                        "const int BTN_ON = 2;",
                        "const int BTN_OFF = 3;",
                        "",
                        "void setup() {",
                        "  pinMode(LED_PIN, OUTPUT);",
                        "  pinMode(BTN_ON, INPUT);",
                        "  pinMode(BTN_OFF, INPUT);",
                        "}",
                        "",
                        "void loop() {",
                        "  if(digitalRead(BTN_ON)) digitalWrite(LED_PIN, HIGH);",
                        "  if(digitalRead(BTN_OFF)) digitalWrite(LED_PIN, LOW);",
                        "}"
                ]},
                { title: "Réalisation pratique (câblage)", content: [
                        "• LED rouge → broche 13 via résistance 220Ω",
                        "• Bouton ON → broche 2 avec résistance pull-down",
                        "• Bouton OFF → broche 3 avec résistance pull-down",
                        "• Alimentation via port USB"
                ]},
                { title: "Difficultés rencontrées", content: [
                        "• Rebonds des boutons (signaux parasites)",
                        "• Erreurs de câblage (connexions incorrectes)",
                        "• Résistances oubliées (pull-down et limitation)",
                        "• États flottants des entrées non connectées"
                ]},
                { title: "Solutions mises en place", content: [
                        "• Résistances pull-down → stabilisation des entrées",
                        "• Délai anti-rebond dans le code",
                        "• Vérification systématique des connexions",
                        "• Tests itératifs et validation du comportement"
                ]},
                { title: "Pistes d'amélioration", content: [
                        "• Ajouter un debounce logiciel avancé",
                        "• Créer un système de bascule (toggle)",
                        "• Ajouter des indicateurs visuels sur les boutons",
                        "• Interface série pour le debug et monitoring"
                ]},
                { title: "Conclusion", content: [
                        "• Projet simple mais riche pédagogiquement",
                        "",
                        "J'ai démontré :",
                        "• Compétences techniques (code et câblage)",
                        "• Capacité pédagogique (explications claires)",
                        "• Capacité de médiation (projet attractif pour débutants)",
                        "• Approche inclusive (accessible à tous les niveaux)",
                        "",
                        "Objectif : valider le titre professionnel",
                        "Responsable d'Espace de Médiation Numérique"
                ]}
            ];

            function addPageWithHeader(doc, pageNum, totalPages) {
                if (pageNum > 1) { doc.addPage(); }
                doc.setFillColor(blueColor[0], blueColor[1], blueColor[2]); doc.rect(0, 0, pageWidth, 15, 'F');
                doc.setTextColor(255, 255, 255); doc.setFontSize(10); doc.setFont("helvetica", "bold");
                doc.text("Projet Arduino Va-et-vient - MODE 83", margin, 10);
                doc.setFillColor(orangeColor[0], orangeColor[1], orangeColor[2]); doc.rect(0, pageHeight - 15, pageWidth, 15, 'F');
                doc.setTextColor(255, 255, 255); doc.setFontSize(8);
                doc.text(`Page ${pageNum}/${totalPages}`, pageWidth - margin - 20, pageHeight - 7);
                doc.text("Jean-Claude Lugo - " + new Date().toLocaleDateString('fr-FR'), margin, pageHeight - 7);
                return 25;
            }

            let currentY = addPageWithHeader(doc, 1, slides_content.length);
            let pageNum = 1;

            slides_content.forEach((slide) => {
                if (currentY > pageHeight - 60) { pageNum++; currentY = addPageWithHeader(doc, pageNum, slides_content.length); }

                if (slide.isTitle) {
                    doc.setTextColor(blueColor[0], blueColor[1], blueColor[2]); doc.setFontSize(24); doc.setFont("helvetica", "bold");
                    const titleLines = doc.splitTextToSize(slide.title, contentWidth);
                    doc.text(titleLines, margin, currentY + 30); currentY += titleLines.length * 12 + 20;
                    doc.setTextColor(orangeColor[0], orangeColor[1], orangeColor[2]); doc.setFontSize(16); doc.setFont("helvetica", "normal");
                    doc.text(slide.subtitle, margin, currentY); currentY += 25;
                    doc.setFillColor(102, 126, 234); doc.roundedRect(margin, currentY, contentWidth, 20, 3, 3, 'F');
                    doc.setTextColor(255,255,255); doc.setFontSize(12); doc.setFont("helvetica", "bold");
                    doc.text(slide.content[0], margin + 10, currentY + 13); currentY += 35;
                } else {
                    doc.setTextColor(blueColor[0], blueColor[1], blueColor[2]); doc.setFontSize(18); doc.setFont("helvetica", "bold");
                    const titleLines = doc.splitTextToSize(slide.title, contentWidth);
                    doc.text(titleLines, margin, currentY); currentY += titleLines.length * 10 + 15;

                    doc.setTextColor(0,0,0); doc.setFontSize(12); doc.setFont("helvetica", "normal");
                    slide.content.forEach((line) => {
                        if (currentY > pageHeight - 40) { pageNum++; currentY = addPageWithHeader(doc, pageNum, slides_content.length); }
                        if (line === "") { currentY += 6; }
                        else if (line.startsWith("const ") || line.startsWith("void ") || line.includes("pinMode") || line.includes("digitalRead") || line.includes("digitalWrite")) {
                            doc.setFont("courier", "normal"); doc.setFontSize(10); doc.setTextColor(80,80,80);
                            doc.text(line, margin + 10, currentY);
                            doc.setFont("helvetica", "normal"); doc.setFontSize(12); doc.setTextColor(0,0,0);
                            currentY += 8;
                        } else if (line.includes(":") && !line.startsWith("•")) {
                            doc.setFont("helvetica", "bold"); doc.setTextColor(orangeColor[0], orangeColor[1], orangeColor[2]);
                            doc.text(line, margin, currentY);
                            doc.setFont("helvetica", "normal"); doc.setTextColor(0,0,0);
                            currentY += 12;
                        } else {
                            const textLines = doc.splitTextToSize(line, contentWidth - 10);
                            doc.text(textLines, margin, currentY);
                            currentY += textLines.length * 8 + 4;
                        }
                    });
                }
                currentY += 20;
            });

            pageNum++; currentY = addPageWithHeader(doc, pageNum, slides_content.length + 1);
            doc.setTextColor(blueColor[0], blueColor[1], blueColor[2]); doc.setFontSize(16); doc.setFont("helvetica", "bold");
            doc.text("Informations complémentaires", margin, currentY); currentY += 20;
            doc.setTextColor(0,0,0); doc.setFontSize(11); doc.setFont("helvetica", "normal");

            const additionalInfo = [
                "Ce document a été généré automatiquement depuis la présentation interactive.",
                "",
                "Ressources utiles :",
                "• Site officiel Arduino : https://www.arduino.cc/",
                "• Tinkercad pour simulation : https://www.tinkercad.com/",
                "• Documentation ATmega328P : https://ww1.microchip.com/",
                "",
                "Schéma de câblage détaillé :",
                "• Pin 2 (BTN_ON) : Bouton + résistance pull-down 10kΩ vers GND",
                "• Pin 3 (BTN_OFF) : Bouton + résistance pull-down 10kΩ vers GND",
                "• Pin 13 (LED) : Résistance 220Ω + LED rouge vers GND",
                "• Alimentation : 5V et GND depuis Arduino",
                "",
                "Contact :",
                "Jean-Claude Lugo",
                "MODE 83 - Centre de formation numérique",
                "Draguignan, Var (83)",
                "",
                "Document généré le : " + new Date().toLocaleString('fr-FR'),
                "",
                "© 2025 MODE 83 - Tous droits réservés"
            ];

            additionalInfo.forEach((line) => {
                if (line === "") { currentY += 6; }
                else if (line.startsWith("•") || line.includes("https://") || line.includes("Pin ")) {
                    doc.setTextColor(orangeColor[0], orangeColor[1], orangeColor[2]);
                    doc.text(line, margin + 10, currentY);
                    doc.setTextColor(0,0,0); currentY += 10;
                } else if (line.includes(":") && !line.includes("https")) {
                    doc.setFont("helvetica", "bold"); doc.text(line, margin, currentY);
                    doc.setFont("helvetica", "normal"); currentY += 12;
                } else { doc.text(line, margin, currentY); currentY += 10; }
            });

            // Récupérer la date actuelle
const today = new Date();

// Formater la date en jj-mm-aaaa
const formattedDate = String(today.getDate()).padStart(2, '0') + '-' +
                      String(today.getMonth() + 1).padStart(2, '0') + '-' +
                      today.getFullYear();

// Construire le nom du fichier PDF
const fileName = `Arduino_Va_et_vient_Presentation_${formattedDate}.pdf`;

            doc.save(fileName);
            alert(`📄 Présentation PDF générée avec succès !\n\nFichier téléchargé : ${fileName}\n\nLe PDF contient :\n✓ ${slides_content.length} diapositives formatées\n✓ En-têtes et pieds de page\n✓ Code Arduino formaté\n✓ Schéma de câblage détaillé\n✓ Informations complémentaires`);
        }

        // Génération d'un fichier texte structuré pour PowerPoint
        function downloadPowerPointStructure() {
            const slidesContent = [
                {
                    title: "Projet Arduino Uno R3 - Va-et-vient REMN 2025",
                    subtitle: "Allumer puis éteindre une LED avec deux boutons poussoirs",
                    content: [
                        "Présenté par Jean-Claude Lugo",
                        "",
                        "MODE 83",
                        "Centre de formation numérique de référence",
                        "Draguignan (Var) - depuis 1990"
                    ]
                },
                { title: "Pourquoi je suis devant vous", content: [
                    "• Présentation : Jean-Claude Lugo",
                    "• Formation : Responsable d'Espace de Médiation Numérique (REMN)",
                    "• Objectif : Montrer mes compétences techniques, pédagogiques et de médiation",
                    "• Projet choisi : Apprentissage de la logique séquentielle avec Arduino"
                ]},
                { title: "Présentation de l'organisme MODE 83", content: [
                    "• Créé en 1990, spécialisé dans le numérique",
                    "• Formations : Développement web, réseaux, médiation numérique",
                    "• Mission : Former, accompagner et insérer dans les métiers d'avenir",
                    "• Expertise : Plus de 30 ans d'expérience dans la formation numérique",
                    "• Label : Grande École du Numérique"
                ]},
                { title: "L'Arduino Uno R3", content: [
                    "• Carte électronique open-source",
                    "• Microcontrôleur : ATmega328P",
                    "• 14 entrées/sorties numériques, 6 analogiques",
                    "• Points forts : Simplicité, accessibilité, pédagogie"
                ]},
                { title: "Outil de simulation : Tinkercad", content: [
                    "• Permet de simuler circuits et codes",
                    "• Réduit les erreurs avant montage réel",
                    "• Idéal pour l'apprentissage et l'autonomie",
                    "• Interface intuitive pour débutants",
                    "• Lien : https://www.tinkercad.com/"
                ]},
                { title: "Le projet choisi : Va-et-vient", content: [
                    "OBJECTIF :",
                    "• Bouton 1 (Pin 2) allume la LED",
                    "• Bouton 2 (Pin 3) éteint la LED",
                    "",
                    "UTILITÉ :",
                    "• Comprendre les entrées numériques",
                    "• Application : interrupteur va-et-vient classique"
                ]},
                { title: "Le code Arduino", content: [
                    "STRUCTURE DU CODE :",
                    "• Déclaration des broches",
                    "• Setup : Configurer les entrées/sorties",
                    "• Loop : Lire boutons et contrôler LED",
                    "",
                    "CODE PRINCIPAL :",
                    "",
                    "const int LED_PIN = 13;",
                    "const int BTN_ON = 2;",
                    "const int BTN_OFF = 3;",
                    "",
                    "void setup() {",
                    "  pinMode(LED_PIN, OUTPUT);",
                    "  pinMode(BTN_ON, INPUT);",
                    "  pinMode(BTN_OFF, INPUT);",
                    "}",
                    "",
                    "void loop() {",
                    "  if(digitalRead(BTN_ON)) digitalWrite(LED_PIN, HIGH);",
                    "  if(digitalRead(BTN_OFF)) digitalWrite(LED_PIN, LOW);",
                    "}"
                ]},
                { title: "Réalisation pratique (câblage)", content: [
                    "• LED rouge → broche 13 via résistance 220Ω",
                    "• Bouton ON → broche 2 avec résistance pull-down",
                    "• Bouton OFF → broche 3 avec résistance pull-down",
                    "• Alimentation via port USB",
                    "",
                    "SCHÉMA DÉTAILLÉ :",
                    "Pin 2 ← Bouton ON ← +5V (avec pull-down 10kΩ vers GND)",
                    "Pin 3 ← Bouton OFF ← +5V (avec pull-down 10kΩ vers GND)",
                    "Pin 13 → Résistance 220Ω → LED rouge → GND"
                ]},
                { title: "Difficultés rencontrées", content: [
                    "• Rebonds des boutons (signaux parasites)",
                    "• Erreurs de câblage (connexions incorrectes)",
                    "• Résistances oubliées (pull-down et limitation)",
                    "• États flottants des entrées non connectées"
                ]},
                { title: "Solutions mises en place", content: [
                    "• Résistances pull-down → stabilisation des entrées",
                    "• Délai anti-rebond dans le code",
                    "• Vérification systématique des connexions",
                    "• Tests itératifs et validation du comportement"
                ]},
                { title: "Pistes d'amélioration", content: [
                    "• Ajouter un debounce logiciel avancé",
                    "• Créer un système de bascule (toggle)",
                    "• Ajouter des indicateurs visuels sur les boutons",
                    "• Interface série pour le debug et monitoring"
                ]},
                { title: "Conclusion", content: [
                    "• Projet simple mais riche pédagogiquement",
                    "",
                    "J'AI DÉMONTRÉ :",
                    "• Compétences techniques (code et câblage)",
                    "• Capacité pédagogique (explications claires)",
                    "• Capacité de médiation (projet attractif pour débutants)",
                    "• Approche inclusive (accessible à tous les niveaux)",
                    "",
                    "🎯 OBJECTIF :",
                    "Valider le titre professionnel",
                    "Responsable d'Espace de Médiation Numérique"
                ]}
            ];

            let content = "PRÉSENTATION POWERPOINT - PROJET ARDUINO VA-ET-VIENT\n";
            content += "======================================================\n";
            content += "Généré le : " + new Date().toLocaleString('fr-FR') + "\n";
            content += "Auteur : Jean-Claude Lugo - MODE 83\n\n";

            slidesContent.forEach((slide, index) => {
                content += `\n${'='.repeat(60)}\n`;
                content += `DIAPOSITIVE ${index + 1} : ${slide.title.toUpperCase()}\n`;
                content += `${'='.repeat(60)}\n\n`;
                if (slide.subtitle) { content += `${slide.subtitle}\n\n`; }
                slide.content.forEach(line => { content += (line === "" ? "\n" : line + "\n"); });
                content += "\n";
            });

            content += `\n${'='.repeat(60)}\nINSTRUCTIONS D'UTILISATION\n${'='.repeat(60)}\n\n`;
            content += "🎯 MÉTHODES D'IMPORT DANS POWERPOINT :\n\n";
            content += "MÉTHODE 1 - Import direct :\n";
            content += "1. Ouvrir PowerPoint\n2. Fichier → Nouveau → Présentation vierge\n3. Copier-coller le contenu de chaque diapositive\n4. Appliquer le design MODE 83 (bleu #1E3C72 / orange #FF6B35)\n\n";
            content += "MÉTHODE 2 - Structure automatique :\n";
            content += "1. Ouvrir ce fichier\n2. Copier le titre et le contenu de chaque diapo\n3. Créer une diapo correspondante\n4. Mettre en forme\n\n";
            content += "🎨 CONSEILS : police Segoe UI/Arial, titres 28-32 pt, contenu 16-18 pt, logo MODE 83.\n\n";
            content += `📊 RÉSUMÉ : • ${slidesContent.length} diapositives structurées • Code Arduino • Schémas • Prêt à présenter\n\n`;
            content += "© 2025 MODE 83 - Jean-Claude Lugo\n";

            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            // Récupérer la date actuelle
const today = new Date();

// Formater la date en jj-mm-aaaa
const formattedDate = String(today.getDate()).padStart(2, '0') + '-' +
                      String(today.getMonth() + 1).padStart(2, '0') + '-' +
                      today.getFullYear();

// Utiliser le format dans le nom du fichier
a.download = `Arduino_Va_et_vient_PowerPoint_Structure_${formattedDate}.txt`;

            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            alert(`📊 Structure PowerPoint téléchargée avec succès !\n\n📁 Fichier : Arduino_Va_et_vient_PowerPoint_Structure_${new Date().toISOString().split('T')[0]}.txt\n\n🎯 UTILISATION SIMPLE :\n\n1️⃣ Ouvrir PowerPoint\n2️⃣ Créer une nouvelle présentation\n3️⃣ Ouvrir le fichier téléchargé\n4️⃣ Copier-coller chaque section dans PowerPoint\n5️⃣ Appliquer le thème de votre choix\n\n✨ RÉSULTAT :\n• ${slidesContent.length} diapositives professionnelles\n• Contenu structuré et formaté\n• Code Arduino complet\n• Schémas de câblage détaillés\n• Thème MODE 83 recommandé\n\n🎨 Cette méthode fonctionne à 100% avec toutes les versions de PowerPoint !`);
        }

        /* Date/heure FR sur la slide 1 */
        function updateDateFR(){
            const el = document.getElementById('dateFR');
            if(!el) return;
            const now = new Date();
            const text = now.toLocaleString('fr-FR', {
                dateStyle: 'full',
                timeStyle: 'medium',
                timeZone: 'Europe/Paris'
            });
            el.textContent = text.charAt(0).toUpperCase() + text.slice(1);
        }
        updateDateFR();
        setInterval(updateDateFR, 1000);

        /* Date/heure sous chaque bloc LED */
        function updateDateHeureUnderLEDs(){
            const now = new Date();
            const fmt = new Intl.DateTimeFormat('fr-FR',{
                weekday:'long', year:'numeric', month:'long', day:'numeric',
                hour:'2-digit', minute:'2-digit', second:'2-digit',
                timeZone: 'Europe/Paris'
            });
            document.querySelectorAll('.date-time-led').forEach(el=>{
                el.textContent = fmt.format(now);
            });
        }
        updateDateHeureUnderLEDs();
        setInterval(updateDateHeureUnderLEDs, 1000);