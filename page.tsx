import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dəvətnamə | İlahə',
    description: 'Xüsusi dəvət - İlahə üçün',
};

export default function Home() {
    return (
        <>
            <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Cormorant Garamond', serif;
          background-color: #FAF9F6;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .card-animate {
          animation: fadeInUp 1s ease-out forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }

        .btn-hover {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .btn-hover:hover {
          transform: scale(1.05);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }
      `}</style>

            <main className="min-h-screen w-full flex items-center justify-center p-6 bg-[#FAF9F6]">
                <div
                    className="card-animate max-w-md w-full bg-white rounded-2xl p-10 sm:p-12"
                    style={{
                        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
                    }}
                >
                    {/* Header */}
                    <h1
                        className="text-center mb-8 text-3xl sm:text-4xl tracking-wide"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            color: '#2C2C2C',
                            letterSpacing: '0.15em',
                        }}
                    >
                        Dəvətnamə
                    </h1>

                    {/* Divider */}
                    <div className="flex justify-center mb-8">
                        <div
                            className="w-16 h-px bg-gradient-to-r from-transparent via-amber-700 to-transparent"
                            style={{ opacity: 0.4 }}
                        />
                    </div>

                    {/* Poetic Text */}
                    <div className="mb-10 text-center">
                        <p
                            className="text-lg sm:text-xl leading-relaxed"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                color: '#4A4A4A',
                                fontStyle: 'italic',
                                lineHeight: '1.9',
                            }}
                        >
                            Səni xatırlayırəm hər an,<br />
                            <span style={{ color: '#8B7355' }}>İlahə</span> — gözəl adın,<br />
                            Səhər şəfəqində, axşam küləyində,<br />
                            Səninlə bir an bölüşmək istəyirəm.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            className="btn-hover px-8 py-3 bg-[#2C2C2C] text-white rounded-full text-base sm:text-lg tracking-wider"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                letterSpacing: '0.1em',
                            }}
                        >
                            Qəbul edirəm
                        </button>
                        <button
                            className="btn-hover px-8 py-3 bg-transparent border border-[#2C2C2C] text-[#2C2C2C] rounded-full text-base sm:text-lg tracking-wider"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                letterSpacing: '0.1em',
                            }}
                        >
                            Daha sonra
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}
