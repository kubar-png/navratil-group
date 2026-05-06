export type FaqCategory = "tlak" | "provoz" | "udrzba" | "zavady";

export const FAQ_CATEGORIES: { slug: FaqCategory; label: string }[] = [
  { slug: "tlak", label: "Tlak" },
  { slug: "provoz", label: "Provoz" },
  { slug: "udrzba", label: "Údržba" },
  { slug: "zavady", label: "Závady" },
];

export type FaqItem = {
  slug: string;
  category: FaqCategory;
  q: string;
  a: string[];
  warn?: string;
};

export const FAQ: FaqItem[] = [
  {
    slug: "tlak-kotle",
    category: "tlak",
    q: "Jaký tlak má mít kotel?",
    a: [
      "Pro provoz většiny moderních kotlů je rozhodující tlak vody v topné soustavě. Kotle mají vestavěnou pojistku, která je vypne při tlaku pod 1 bar — chrání to výměník před přehřátím.",
      "Zkontrolujte manometr na kotli. Pokud ukazuje pod 1 bar, doplňte vodu, dokud tlak studené soustavy nebude 1,5 bar nebo víc.",
      "Některé kotle se zapnou samy, jiné vyžadují stisk resetu nebo přepnutí přepínače — postup najdete v návodu. Samotné odpojení a opětovné zapojení do zásuvky obvykle nepomůže.",
    ],
  },
  {
    slug: "prodluzovacka",
    category: "provoz",
    q: "Můžu kotel zapojit do prodlužovačky nebo rozdvojky?",
    a: [
      "Ne. Kotel by měl mít vlastní vyhrazenou zásuvku jištěnou samostatným jističem.",
      "Použití rozdvojky nebo prodlužovačky může způsobit, že se kotel nezapálí — fáze se přivede špatným směrem. Jako výjimka je možné na stejné zásuvce mít přijímač bezdrátového termostatu.",
      "Pokud kotel ze zásuvky nestartuje, ověřte funkčnost zásuvky jiným spotřebičem a kotel resetujte.",
    ],
  },
  {
    slug: "kontrolka-blika",
    category: "zavady",
    q: "Co znamená, když kotel hlásí F22, E1 nebo bliká kontrolka?",
    a: [
      "Každý výrobce má vlastní kódy. Číslo nebo blikací kód najdete v servisní příručce — bývá zalepený zevnitř krytu kotle.",
      "Nejčastější význam: F22 / E1 / blikání 1× = nízký tlak v soustavě (viz dotaz na tlak). E2 nebo trvale svítící červená = porucha snímače plamene nebo přerušení tahu spalin.",
      "Při kódech zápalu nebo plamene kotel resetujte (1×). Pokud chyba nastane znovu, zavolejte dispečink.",
    ],
  },
  {
    slug: "rocni-servis",
    category: "udrzba",
    q: "Jak často volat servis?",
    a: [
      "Doporučení výrobce platí pro každé plynové zařízení: pravidelný roční servis. Ideálně před začátkem topné sezóny — v září, říjnu.",
      "Servis prodlouží životnost kotle, podchytí opotřebení dřív, než se z něj stane porucha, a odhalí drobné netěsnosti plynové i spalinové.",
      "Zákazníkům, které servisujeme dlouhodobě, dáváme přednost při havarijních zásazích a držíme jejich servisní historii v databázi.",
    ],
  },
  {
    slug: "topi-tepla-voda",
    category: "zavady",
    q: "Kotel ohřeje teplou vodu, ale netopí. Proč?",
    a: [
      "Nejčastější příčiny: nízký tlak v topné soustavě, zavzdušněná soustava, zaseknuté čerpadlo nebo trojcestný ventil přepínání mezi topením a TUV.",
      "Krok 1: ověřte tlak (1,5 bar studená). Krok 2: odvzdušněte radiátory. Krok 3: nastavte termostat na vyšší žádanou teplotu, ať voláte volání po teple.",
      "Pokud po těchto krocích kotel netopí, jde nejspíš o trojcestný ventil — to už je servisní zásah.",
    ],
  },
  {
    slug: "kondenzacni-kotel",
    category: "provoz",
    q: "Co je to kondenzační kotel a má smysl?",
    a: [
      "Kondenzační kotel získává teplo i z vodní páry ve spalinách — kondenzuje ji a využije skupenské teplo. Účinnost se tím dostane nad 95 % (vůči výhřevnosti).",
      "Plný efekt má kotel jen při nízkoteplotním provozu — typicky podlahové vytápění nebo nadimenzované radiátory s teplotou vody do 55 °C.",
      "Vyžaduje plastovou komínovou vložku a odvod kondenzátu. Při výměně klasického kotle obojí vyřešíme.",
    ],
  },
  {
    slug: "zelena-usporam",
    category: "provoz",
    q: "Můžu na kotel nebo zateplení dostat dotaci?",
    a: [
      "Ano — nejčastěji přes program Zelená úsporám. Podporuje výměnu zdroje tepla, zateplení, fotovoltaiku, akumulační nádrže a další.",
      "Pomůžeme se dvěma věcmi: 1) navrhneme řešení splňující podmínky programu, 2) připravíme technické podklady pro žádost.",
      "Konkrétní výši a dostupnost dotace vždy ověřujeme aktuálně — pravidla programu se v čase mění.",
    ],
  },
  {
    slug: "irc-regulace",
    category: "udrzba",
    q: "Co je to IRC regulace?",
    a: [
      "IRC = Individual Room Control, individuální regulace teploty po místnostech. Místo jediného termostatu pro celý byt máte termostat v každé klíčové místnosti.",
      "Výhoda: nepřetápíte ložnici, dětský pokoj nebo nepoužívané místnosti. Energetická úspora bývá v jednotkách až desítkách procent — záleží na soustavě.",
      "IRC se nasazuje spolu s hydraulickým vyvážením — bez něj se okruhy mezi sebou perou a komfort to nezlepší.",
    ],
  },
  {
    slug: "rocni-servis-priprava",
    category: "udrzba",
    q: "Jak se připravit na roční servis?",
    a: [
      "Stačí málo: zpřístupnit prostor kolem kotle (cca 1 m² volna) a mít po ruce servisní knížku. Vodu ze soustavy nevypouštějte.",
      "Pokud máte staré účty za plyn nebo záznamy ze spotřeby, vezměte je — pomůže to porovnat účinnost v čase.",
      "Servis trvá 60–90 minut. Po dobu servisu kotel netopí a neohřívá teplou vodu — naplánujte si to, prosím.",
    ],
  },
  {
    slug: "zapach-plynu",
    category: "zavady",
    q: "Co dělat, když cítím plyn?",
    a: [
      "Nepoužívejte světla, vypínače ani otevřený oheň. Otevřete okna a opusťte prostor.",
      "Vypněte hlavní uzávěr plynu (obvykle u plynoměru nebo na fasádě domu).",
      "Zavolejte pohotovostní linku plynárenského distributora 1239 — z bezpečné vzdálenosti, nejlépe od souseda.",
      "Náš servis volejte až poté, co je situace zajištěna.",
    ],
    warn: "Bezpečnost: úniky plynu jsou život ohrožující. Postupujte podle této instrukce, ne podle paměti.",
  },
];
