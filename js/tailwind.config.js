// ==========================================================================
// Khulio Web — Configuração do Tailwind CSS (via CDN)
// ==========================================================================
tailwind.config = {
    darkMode: 'class', // Habilita o modo escuro baseado em classe
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
            colors: {
                royal: '#2563EB',
                preto: '#050505',
                cinza: '#F5F7FA',
            }
        }
    }
}
