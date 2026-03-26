import React from 'react';

const tools = [
  {
    titleWhite: "CALCULADORA TRÁFEGO",
    titleCyan: "LOJA DE VEICULOS",
    url: "https://calculadora-trafego-five.vercel.app/"
  },
  {
    titleWhite: "CALCULADORA TRÁFEGO",
    titleCyan: "PROTEÇÃO VEICULAR",
    url: "https://calculadora-prote-o.vercel.app/"
  },
  {
    titleWhite: "CALCULADORA",
    titleCyan: "IMPOSTO",
    url: "https://calculadoradeimposto.lovable.app/"
  },
  {
    titleWhite: "CABUETA",
    titleCyan: ".IA",
    url: "https://cabueta.netlify.app/"
  },
  {
    titleWhite: "CALCULADORA",
    titleCyan: "SQUAD",
    url: "https://calculadora-squad-athena.vercel.app/"
  },
  {
    titleWhite: "VENDA",
    titleCyan: ".IA",
    url: "https://dashboard.vendaia.app.br/"
  },
  {
    titleWhite: "CRM",
    titleCyan: "VENDA.IA",
    url: "https://crm.vendaia.app.br/"
  },
  {
    titleWhite: "CRIATIVIVO",
    titleCyan: "",
    url: "https://criativivo.com.br/campaigns"
  },
  {
    titleWhite: "FORMAÇÃO",
    titleCyan: "NOVA ERA",
    url: "https://aegauto.astronmembers.com/dashboard"
  },
  {
    titleWhite: "FORMAÇÃO",
    titleCyan: "COMERCIAL INTERNO",
    url: "https://aegmedia.astronmembers.com/dashboard"
  },
  {
    titleWhite: "PROPOSTA",
    titleCyan: "NOVA ERA",
    url: "https://proposta.aegmedia.com.br/veiculos-l-compacta/"
  },
  {
    titleWhite: "ORACULO",
    titleCyan: "",
    url: "https://oraculo-alpha.vercel.app/"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#222222] flex flex-col items-center py-16 px-6 font-sans">
      {/* Header */}
      <div className="flex flex-col items-center mb-12">
        <div className="flex flex-col items-center leading-none mb-6">
          <span className="text-white text-6xl font-black tracking-tighter">AEG</span>
          <span className="text-[#00e5ff] text-xl font-bold tracking-[0.3em] mt-1">MEDIA</span>
        </div>
        <p className="text-[#00e5ff] text-center text-sm md:text-base font-medium max-w-lg">
          Toque em um dos cards abaixo e você será redirecionado para a página correspondente
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl">
        {tools.map((tool, index) => (
          <a
            key={index}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[220px] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(0,229,255,0.1)] border border-white/5 group"
          >
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.1] flex flex-col">
              <span className="text-white group-hover:text-gray-200 transition-colors">{tool.titleWhite}</span>
              {tool.titleCyan && (
                <span className="text-[#00e5ff] group-hover:text-[#33ebff] transition-colors">{tool.titleCyan}</span>
              )}
            </h2>
          </a>
        ))}
      </div>
    </div>
  );
}
