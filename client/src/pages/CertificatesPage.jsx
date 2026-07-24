import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import jsPDF from 'jspdf';
import { Award, Download, CheckCircle, Sparkles } from 'lucide-react';
import { useSelector } from 'react-redux';

const CertificatesPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/certificates')
      .then((res) => {
        setCertificates(res.data.certificates);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleGenerateDemoCert = () => {
    api.post('/certificates/generate', {
      skillName: 'React.js Full-Stack Architecture',
      level: 'Expert',
      hoursCompleted: 10
    })
      .then((res) => {
        setCertificates([res.data.certificate, ...certificates]);
      })
      .catch((err) => console.error(err));
  };

  const downloadPDF = (cert) => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Dark elegant background border
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 297, 210, 'F');

    doc.setDrawColor(34, 197, 94); // emerald-500
    doc.setLineWidth(3);
    doc.rect(10, 10, 277, 190);

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(26);
    doc.text('SKILL SWAP PLATFORM', 148.5, 45, { align: 'center' });

    doc.setTextColor(34, 197, 94);
    doc.setFontSize(16);
    doc.text('CERTIFICATE OF MILESTONE ACHIEVEMENT', 148.5, 60, { align: 'center' });

    doc.setTextColor(200, 200, 200);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text('This is to certify that', 148.5, 80, { align: 'center' });

    // Recipient Name
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(user?.name || cert.recipient?.name || 'Peer Scholar', 148.5, 95, { align: 'center' });

    // Body
    doc.setTextColor(200, 200, 200);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`has successfully completed ${cert.hoursCompleted || 5} hours of collaborative peer skill exchange in`, 148.5, 115, { align: 'center' });

    doc.setTextColor(34, 197, 94);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text(cert.skillName, 148.5, 130, { align: 'center' });

    doc.setTextColor(150, 150, 150);
    doc.setFontSize(10);
    doc.text(`Certificate No: ${cert.certificateNumber} | Issued: ${new Date(cert.issuedDate).toLocaleDateString()}`, 148.5, 160, { align: 'center' });
    doc.text('Verified zero-money peer learning exchange platform.', 148.5, 170, { align: 'center' });

    doc.save(`${cert.certificateNumber}.pdf`);
  };

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Award className="w-7 h-7 text-yellow-500" /> Digital Certificates
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Earn verified digital PDF certificates for every skill milestone completed on Skill Swap!
          </p>
        </div>

        <button
          onClick={handleGenerateDemoCert}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 flex items-center gap-2 hover:opacity-90 transition"
        >
          <Sparkles className="w-4 h-4" /> Issue Milestone Certificate
        </button>
      </div>

      {/* Certificates Grid */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading your certificates...</div>
      ) : certificates.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-3">
          <p className="text-gray-500 dark:text-gray-400 text-sm">No certificates issued yet.</p>
          <button
            onClick={handleGenerateDemoCert}
            className="px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold"
          >
            Claim First Skill Certificate
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div key={cert._id} className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6 text-white relative overflow-hidden">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-brand-400 font-extrabold text-xs uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4" /> Verified Skill Swap Certificate
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{cert.certificateNumber}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white">{cert.skillName}</h3>
                <p className="text-xs text-slate-400">Awarded to <span className="font-bold text-white">{user?.name}</span> for {cert.hoursCompleted} hours of peer exchange</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="text-[10px] text-slate-400">Issued: {new Date(cert.issuedDate).toLocaleDateString()}</span>
                <button
                  onClick={() => downloadPDF(cert)}
                  className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-slate-950 font-bold text-xs flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificatesPage;
