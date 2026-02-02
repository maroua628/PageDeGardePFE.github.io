const express = require('express');
const PDFDocument = require('pdfkit');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/generate-pdf', async (req, res) => {
    try {
        const { nom, prenom, filiere, etablissement, sujet, prompt } = req.body;

        const doc = new PDFDocument({ size: 'A4', margin: 50 });
        
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=Page_Garde_PFE.pdf`);
        doc.pipe(res);

        doc.font('Helvetica-Bold').fontSize(11).text("Royaume du Maroc", { align: 'center' });
        doc.moveDown(0.2);
        doc.text(`Université ${etablissement.toUpperCase()}`, { align: 'center' });
        doc.moveDown(0.2);
        doc.text("Ecole Nationale des Sciences Appliquées Oujda", { align: 'center' });
        doc.moveDown(0.2);
        doc.text(`Filière ${filiere}`, { align: 'center' });

        doc.moveDown(3);

        doc.font('Helvetica-Bold').fontSize(15).text("Mémoire de Projet de Fin d’Étude", { align: 'center' });
        doc.moveDown(0.6);
        doc.font('Helvetica').fontSize(11).text("Présenté en vue d’obtenir", { align: 'center' });
        doc.moveDown(0.6);
        doc.font('Helvetica-Bold').fontSize(15).text("Le Diplôme d’Ingénieur d’État", { align: 'center' });
        doc.moveDown(0.6);
        doc.font('Helvetica').fontSize(11).text(`Spécialité : ${filiere}`, { align: 'center' });
        doc.text("N° : GI 2025/2026", { align: 'center' });

        doc.moveDown(2.5);
        doc.font('Helvetica-Bold').fontSize(12).text("Sujet :", { align: 'center' });
        doc.moveDown(1);

        const sujetY = doc.y;
        doc.moveTo(50, sujetY).lineTo(545, sujetY).lineWidth(1.5).stroke();
        
        doc.moveDown(1.5);
        doc.font('Helvetica-Bold').fontSize(18).text(sujet, { 
            align: 'center',
            lineGap: 4
        });
        doc.moveDown(1.5);
        
        doc.moveTo(50, doc.y).lineTo(545, doc.y).lineWidth(1.5).stroke();

        doc.moveDown(4);

        const startY = doc.y;
        const col1X = 80;
        const col2X = 330;

        doc.font('Helvetica-Bold').fontSize(11).text("Réalisé par :", col1X, startY, { underline: true });
        doc.font('Helvetica').fontSize(11).text(`${prenom} ${nom}`, col1X);
        
        doc.moveDown(2);
        doc.font('Helvetica-Bold').text("Membres du Jury :", col1X, doc.y, { underline: true });
        doc.font('Helvetica').fontSize(10).lineGap(2);
        doc.text("Pr. Mohammed SABER");
        doc.text("Pr. Mohammed Ghaouth BELKASMI");
        doc.text("Pr. Zakaria HAJA");

        doc.font('Helvetica-Bold').fontSize(11).text("Soutenu le :", col2X, startY, { underline: true });
        doc.font('Helvetica').fontSize(11).text("30/01/2026", col2X);

        doc.moveDown(2);
        doc.font('Helvetica-Bold').text("Encadré par :", col2X, doc.y, { underline: true });
        doc.font('Helvetica').fontSize(10).lineGap(2);
        doc.text("Mr. BOUCHENTOUF Toumi");
        doc.font('Helvetica').fontSize(11).text("Année Universitaire 2025-2026", 0, 770, { 
            align: 'center',
            width: 595 
        });

        doc.end();
        console.log("PDF généré avec succès !");

    } catch (error) {
        console.error("Erreur serveur :", error);
        res.status(500).json({ error: "Erreur lors de la génération du PDF" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur prêt sur http://localhost:${PORT}`);
});