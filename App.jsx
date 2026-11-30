// part 1
// React-იდან შემოგვაქვს სამი Hook, რომლებიც კომპონენტის მდგომარეობასა და გვერდის განახლებას მართავს.
import { useEffect, useMemo, useState } from "react";
//  useEffect, useMemo, useState- ესენი არის hook-ები, ამ კოდის საშუალებით ფაილში შემოგვაქ hook
// useState ინახავს მონაცემებს
// useEffect გამოიყენება API-დან ქვეყნების წამოსაღებად
import {
  Search, Globe2, MapPin, Users, Languages, X, ChevronLeft,
  ChevronRight, ArrowUpDown, Compass, Earth, RefreshCw, SlidersHorizontal
} from "lucide-react";
// ეს არის icon-ები

// API_URL ინახავს იმ მისამართს, საიდანაც ქვეყნების მონაცემები უნდა წამოვიღოთ.
const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

// regions არის კონტინენტების სია, რომელიც ფილტრის ჩამოსაშლელ მენიუში გამოიყენება.
const regions = ["ყველა კონტინენტი", "Africa", "Americas", "Asia", "Europe", "Oceania", "Antarctic"];
// regionLabels აკავშირებს API-დან მიღებულ ინგლისურ სახელებს ქართულ დასახელებებთან.
const regionLabels = {
  Africa: "აფრიკა",
  Americas: "ამერიკა",
  Asia: "აზია",
  Europe: "ევროპა",
  Oceania: "ოკეანეთი",
  Antarctic: "ანტარქტიდა",
};

const formatNumber = (number) =>
  typeof number === "number" ? new Intl.NumberFormat("ka-GE").format(number) : "უცნობია";
// რიცხვს ქართულ ლოკალზე მორგებულ ფორმატში აჩვენებს

// Navbar არის გვერდის ზედა ნავიგაციის კომპონენტი
function Navbar() {
  return (
    <header className="border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 font-extrabold tracking-tight text-slate-900">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Globe2 size={22} />
          </span>
          <span className="text-xl">World<span className="text-indigo-600">ly.</span></span>
        </a>
        <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-500 sm:flex">
          <Compass size={16} className="text-indigo-600" />
          აღმოაჩინე მსოფლიო
        </div>
        <a href="#countries" className="rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
          ქვეყნების ნახვა
        </a>
      </div>
    </header>
  );
}

// ----------------------------------------------------------------------------------

// Hero არის მთავარი/საწყისი ბლოკი. total პროპით იღებს ქვეყნების საერთო რაოდენობას App კომპონენტიდან.
function Hero({ total }) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950">
      <div className="absolute inset-0 -z-10 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 80% 20%, #6366f1 0, transparent 32%), radial-gradient(circle at 10% 90%, #0ea5e9 0, transparent 28%)"
      }} />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:px-8">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-200">
            <Earth size={14} /> შენი ციფრული ატლასი
          </div>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            მსოფლიო შენს <span className="text-indigo-300">ხელისგულზე.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            მოძებნე ქვეყნები, დაათვალიერე კონტინენტები და აღმოაჩინე საინტერესო ფაქტები მსოფლიოს სხვადასხვა კუთხიდან.
          </p>
          <a href="#countries" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 font-bold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-400">
            დაიწყე აღმოჩენა <ChevronRight size={18} />
          </a>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-5 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">მსოფლიოს მონაცემები</span>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">Live API</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Stat value={total ? formatNumber(total) : "—"} label="ქვეყანა და ტერიტორია" icon={<Globe2 size={18} />} />
              <Stat value="6" label="კონტინენტი" icon={<MapPin size={18} />} />
              <Stat value="REST" label="მონაცემთა წყარო" icon={<RefreshCw size={18} />} />
              <Stat value="24/7" label="ხელმისაწვდომობა" icon={<Compass size={18} />} />
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <span className="text-3xl">🌍</span>
              <div>
                <p className="text-sm font-bold text-white">დედამიწა გელოდება</p>
                <p className="mt-1 text-xs text-slate-300">მონაცემები ქვეყნებზე და კონტინენტებზე</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Stat აჩვენებს ერთ სტატისტიკურ ბარათს. value არის მნიშვნელობა, label წარწერაა, icon ლოგო
function Stat({ value, label, icon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <div className="mb-3 text-indigo-300">{icon}</div>
      <p className="text-2xl font-extrabold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-300">{label}</p>
    </div>
  );
}

// SearchBar არის საძიებო ველი. value ინახავს ტექსტს, onChange რეაგირებს მის ცვლილებაზე, onSubmit კი ძებნის გაგზავნაზე.
function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="relative flex w-full items-center">
      <Search className="absolute left-4 text-slate-400" size={19} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="მაგ: საქართველო, Japan, France..."
        aria-label="ქვეყნის ძებნა"
        className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-28 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
      />
      <button type="submit" className="absolute right-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700">
        ძებნა
      </button>
    </form>
  );
}

// FilterPanel შეიცავს კონტინენტის არჩევისა და დალაგების ფილტრებს
function FilterPanel({ region, onRegionChange, sort, onSortChange, count }) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
        <SlidersHorizontal size={17} className="text-indigo-600" />
        <span>ფილტრები</span>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">{count} შედეგი</span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <select value={region} onChange={(e) => onRegionChange(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-indigo-400">
          {regions.map((r) => <option key={r} value={r}>{r === "ყველა კონტინენტი" ? r : regionLabels[r]}</option>)}
        </select>
        <select value={sort} onChange={(e) => onSortChange(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-indigo-400">
          <option value="az">სახელი: A → Z</option>
          <option value="za">სახელი: Z → A</option>
          <option value="population">მოსახლეობა: მეტი → ნაკლები</option>
        </select>
      </div>
    </div>
  );
}

// CountryCard აჩვენებს ერთი ქვეყნის ბარათს. country შეიცავს ქვეყნის მონაცემებს, onSelect კი ბარათზე დაჭერისას იძახება.
function CountryCard({ country, onSelect }) {
  const name = country.name?.common || "უცნობი ქვეყანა";
  // ვიღებთ დედაქალაქების სიიდან პირველ მნიშვნელობას; თუ მონაცემი არ არის, ვაჩვენებთ "დედაქალაქი უცნობია"
  const capital = country.capital?.[0] || "დედაქალაქი უცნობია";
  return (
    <button onClick={() => onSelect(country)} className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft">
      <div className="relative h-40 overflow-hidden bg-slate-100">
        {country.flags?.svg || country.flags?.png ? (
          <img src={country.flags.svg || country.flags.png} alt={`${name}-ის დროშა`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        ) : <div className="grid h-full place-items-center text-slate-400"><Globe2 size={40} /></div>}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-700 shadow-sm">
          {regionLabels[country.region] || country.region || "უცნობია"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="truncate text-lg font-extrabold text-slate-900">{name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><MapPin size={14} /> {capital}</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-400">მოსახლეობა</span>
          <span className="text-sm font-bold text-slate-700">{formatNumber(country.population)}</span>
        </div>
      </div>
    </button>
  );
}

// Loader გამოჩნდება მაშინ, როცა API-დან მონაცემები ჯერ იტვირთება.
function Loader() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      <p className="mt-4 text-sm font-semibold">მსოფლიოს მონაცემები იტვირთება...</p>
    </div>
  );
}

// ErrorMessage აჩვენებს შეცდომის ტექსტს. onRetry ფუნქცია ხელახლა ცდის მონაცემების წამოღებას.
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="col-span-full rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center">
      <p className="text-lg font-bold text-rose-800">მონაცემების ჩატვირთვა ვერ მოხერხდა</p>
      <p className="mt-2 text-sm text-rose-700">{message}</p>
      <button onClick={onRetry} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-700">
        <RefreshCw size={16} /> თავიდან ცდა
      </button>
    </div>
  );
}

// DetailsModal არის ამომხტარი ფანჯარა, რომელშიც არჩეული ქვეყნის დამატებითი ინფორმაცია ჩანს.
function DetailsModal({ country, onClose }) {
  // თუ ქვეყანა არჩეული არ არის, მოდალი არ უნდა გამოჩნდეს.
  if (!country) return null;
  // Object.values ობიექტის მნიშვნელობებს მასივში აქცევს, რათა ენებისა და ვალუტების ჩვენება გაგვიადვილდეს.
  const languages = Object.values(country.languages || {});
  // ვალუტების ობიექტიდან ვიღებთ მნიშვნელობებს და ვქმნით ტექსტს სახელითა და სიმბოლოთი.
  // map თითოეულ ვალუტაზე გადის; თუ სიმბოლო არ აქვს, მხოლოდ სახელს ტოვებს.
  const currencies = Object.values(country.currencies || {}).map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`);
  // არჩეული ქვეყნის გავრცელებული სახელი მოდალის სათაურისთვის.
  const name = country.name?.common || "უცნობი ქვეყანა";

  return (
    <div onMouseDown={(e) => e.target === e.currentTarget && onClose()} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <section role="dialog" aria-modal="true" aria-label={`${name}-ის დეტალები`} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="relative h-48 bg-slate-100">
          {country.flags?.svg || country.flags?.png ? <img src={country.flags.svg || country.flags.png} alt={`${name}-ის დროშა`} className="h-full w-full object-cover" /> : null}
          <button onClick={onClose} aria-label="დახურვა" className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-700 shadow hover:bg-white"><X size={19} /></button>
        </div>
        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{regionLabels[country.region] || country.region}</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{name}</h2>
          {country.name?.official && <p className="mt-1 text-sm text-slate-500">{country.name.official}</p>}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Detail label="დედაქალაქი" value={country.capital?.join(", ") || "უცნობია"} />
            <Detail label="მოსახლეობა" value={formatNumber(country.population)} />
            <Detail label="ფართობი" value={country.area ? `${formatNumber(country.area)} კმ²` : "უცნობია"} />
            <Detail label="ქვეყნის კოდი" value={country.cca3 || "—"} />
            <Detail label="ენა" value={languages.join(", ") || "უცნობია"} />
            <Detail label="ვალუტა" value={currencies.join(", ") || "უცნობია"} />
          </div>
          {country.maps?.googleMaps && <a href={country.maps.googleMaps} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white hover:bg-indigo-700"><MapPin size={17} /> რუკაზე ნახვა</a>}
        </div>
      </section>
    </div>
  );
}

// Detail აჩვენებს ერთ მონაცემს მოდალის შიგნით: მაგალითად დედაქალაქს ან მოსახლეობას.
function Detail({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-1 break-words text-sm font-bold text-slate-800">{value}</p>
    </div>
  );
}

// Pagination მართავს გვერდებს. page არის მიმდინარე გვერდი, totalPages — გვერდების რაოდენობა, onPageChange — გვერდის შეცვლის ფუნქცია.
function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="mt-9 flex items-center justify-center gap-4">
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)} className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-indigo-300 disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={18} /></button>
      <span className="text-sm font-semibold text-slate-600">გვერდი {page} / {totalPages}</span>
      <button disabled={page === totalPages} onClick={() => onPageChange(page + 1)} className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-indigo-300 disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={18} /></button>
    </div>
  );
}

// App არის მთავარი კომპონენტი, რომელიც აერთიანებს ყველა სხვა კომპონენტს და მართავს აპლიკაციის მონაცემებს.
export default function App() {
  // useState ქმნის state-ს. countries-ში ვინახავთ API-დან მიღებულ ქვეყნების მასივს.
  const [countries, setCountries] = useState([]);
  // search ინახავს საძიებო ველში ამჟამად აკრეფილ ტექსტს.
  const [search, setSearch] = useState("");
  // submittedSearch ინახავს უკვე დადასტურებულ საძიებო სიტყვას, რომლითაც რეალურად ვფილტრავთ ქვეყნებს.
  const [submittedSearch, setSubmittedSearch] = useState("");
  // region ინახავს არჩეულ კონტინენტს. საწყისად არჩეულია ყველა კონტინენტი.
  const [region, setRegion] = useState("ყველა კონტინენტი");
  // sort განსაზღვრავს დალაგების წესს: az, za ან population.
  const [sort, setSort] = useState("az");
  // selectedCountry ინახავს იმ ქვეყანას, რომელზეც მომხმარებელმა დააჭირა; null ნიშნავს, რომ ქვეყანა არჩეული არ არის.
  const [selectedCountry, setSelectedCountry] = useState(null);
  // page ინახავს მიმდინარე გვერდის ნომერს. საწყისად პირველი გვერდია.
  const [page, setPage] = useState(1);
  // loading გვატყობინებს, მიმდინარეობს თუ არა მონაცემების ჩატვირთვა.
  const [loading, setLoading] = useState(true);
  // error ინახავს შეცდომის შეტყობინებას, თუ მონაცემების წამოღება ვერ მოხერხდა.
  const [error, setError] = useState("");
  // retry გამოიყენება API-ს ხელახლა გამოსაძახებლად. მისი შეცვლა useEffect-ს ხელახლა აამუშავებს.
  const [retry, setRetry] = useState(0);
  // ერთ გვერდზე მაქსიმუმ 12 ქვეყნის ბარათი გამოჩნდება.
  const perPage = 12;

  // API-დან ყველა ქვეყნის წამოღება ხდება კომპონენტის ჩატვირთვისას.
  useEffect(() => {
    // AbortController გვაძლევს საშუალებას, საჭიროების შემთხვევაში მიმდინარე fetch მოთხოვნა გავაუქმოთ.
    const controller = new AbortController();

    // ასინქრონული ფუნქცია, რომელიც API-დან ქვეყნების მონაცემებს ითხოვს.
    async function fetchCountries() {
      try {
        // ვანიშნებთ, რომ მონაცემების ჩატვირთვა დაიწყო.
        setLoading(true);
        // ძველი შეცდომის შეტყობინებას ვასუფთავებთ ახალი მოთხოვნის დაწყებამდე.
        setError("");
        // fetch აგზავნის მოთხოვნას API-ს მისამართზე; await ელოდება პასუხის მიღებას.
        const response = await fetch(API_URL, { signal: controller.signal });
        // console.log აჩვენებს სერვერის პასუხის სტატუსს დეველოპერის კონსოლში.
        console.log("Status:", response.status);
        // თუ პასუხი წარმატებული არ არის, ვაგენერირებთ შეცდომას, რომელსაც catch ბლოკი დაიჭერს.
        if (!response.ok) throw new Error(`სერვერმა დააბრუნა შეცდომა (${response.status})`);
        // მიღებულ პასუხს JSON ფორმატიდან JavaScript მონაცემებად ვაქცევთ.
        const data = await response.json();

        // map ქმნის ახალ მასივს და თითოეული ქვეყნის მონაცემებს ახალ ობიექტში ათავსებს.
        // ...country აკოპირებს არსებულ ველებს, ქვემოთ კი ზოგი ველი იცვლება/ემატება.
        const formattedData = data.map((country) => ({
          ...country, // ინარჩუნებს ქვეყნის ყველა თავდაპირველ ველს.
          population: 0, // ამ ეტაპზე მოსახლეობის მნიშვნელობას ნულით ანაცვლებს.

          flags: { // დროშის მისამართების ობიექტი.
            png: "",
            svg: "",
          },
          maps: {}, // რუკის ბმულების ცარიელი ობიექტი.

        }));

        // formattedData-ს ვინახავთ countries state-ში.
        setCountries(formattedData);


        // აქ countries თავიდან ივსება API-დან მიღებული ორიგინალი data-თი; ეს წინა setCountries(formattedData)-ს შედეგს ანაცვლებს.
        setCountries(data);
      // catch შესრულდება, თუ fetch-ისას ან მონაცემების დამუშავებისას შეცდომა მოხდა.
      } catch (err) {
        // შეცდომის დეტალები გამოჩნდება კონსოლში, რაც პრობლემის მოძებნაში გვეხმარება.
        console.log("API Error:", err);

        // თუ შეცდომა მოთხოვნის გაუქმებით არ არის გამოწვეული, მის ტექსტს state-ში ვინახავთ.
        if (err.name !== "AboutError") {
          setError(err.message);
        }
      // finally სრულდება როგორც წარმატების, ისე შეცდომის შემთხვევაში.
      } finally {
        // თუ მოთხოვნა გაუქმებული არ არის, ჩატვირთვის სტატუსს ვთიშავთ.
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    // useEffect-ის გაშვებისას ვიძახებთ ფუნქციას, რომელიც ქვეყნებს წამოიღებს.
    fetchCountries();
    // კომპონენტის განახლების/მოხსნისას ვაუქმებთ ძველ მოთხოვნას, რათა არასაჭირო პასუხი აღარ დამუშავდეს.
    return () => controller.abort();
  }, [retry]);

  // useMemo ინახავს გამოთვლილ შედეგს და ხელახლა ითვლის მხოლოდ მაშინ, როცა დამოკიდებულებები შეიცვლება.
  // აქ ხდება ქვეყნების ძებნა, კონტინენტით გაფილტვრა და დალაგება.
  const filteredCountries = useMemo(() => {
    // trim აშორებს ტექსტის დასაწყისსა და ბოლოში არსებულ გამოტოვებებს; toLocaleLowerCase ტექსტს პატარა ასოებად აქცევს.
    const query = submittedSearch.trim().toLocaleLowerCase();
    // filter თითოეულ ქვეყანას ამოწმებს და ტოვებს მხოლოდ იმ ქვეყნებს, რომლებიც პირობებს აკმაყოფილებს.
    let result = countries.filter((country) => {
      // საძიებლად ვამზადებთ ქვეყნის გავრცელებულ სახელს პატარა ასოებით. თუ არ არსებობს, ცარიელი ტექსტია.
      const common = country.name?.common?.toLocaleLowerCase() || "";
      // საძიებლად ვამზადებთ ქვეყნის ოფიციალურ სახელს.
      const official = country.name?.official?.toLocaleLowerCase() || "";
      // დედაქალაქების სახელებს ერთ ტექსტად ვაერთიანებთ, რათა მათშიც შესაძლებელი იყოს ძებნა.
      const capital = country.capital?.join(" ").toLocaleLowerCase() || "";
      // ამოწმებს, ემთხვევა თუ არა საძიებო სიტყვა გავრცელებულ/ოფიციალურ სახელს ან დედაქალაქს. ცარიელი query ყველა ქვეყანას ატარებს.
      const matchesSearch = !query || common.includes(query) || official.includes(query) || capital.includes(query);
      // ამოწმებს კონტინენტის ფილტრს: ყველა კონტინენტის არჩევისას ყველა ქვეყანა გადის.
      const matchesRegion = region === "ყველა კონტინენტი" || country.region === region;
      return matchesSearch && matchesRegion;
    });

    // ვქმნით მასივის ასლს, რათა sort-მა საწყისი countries მასივი პირდაპირ არ შეცვალოს.
    result = [...result];
    // az რეჟიმში ქვეყნებს სახელის მიხედვით ზრდადობით ვალაგებთ (A-დან Z-მდე).
    if (sort === "az") result.sort((a, b) => a.name.common.localeCompare(b.name.common));
    // za რეჟიმში სახელებს უკუღმა, Z-დან A-მდე ვალაგებთ.
    if (sort === "za") result.sort((a, b) => b.name.common.localeCompare(a.name.common));
    // population რეჟიმში ქვეყნებს მოსახლეობის რაოდენობის კლებადობით ვალაგებთ.
    if (sort === "population") result.sort((a, b) => (b.population || 0) - (a.population || 0));
    return result;
  // ეს ოთხი dependency განსაზღვრავს, როდის უნდა გადაითვალოს useMemo-ს შედეგი.
  }, [countries, submittedSearch, region, sort]);

  // Math.ceil ამრგვალებს გვერდების რაოდენობას ზემოთ; Math.max უზრუნველყოფს, რომ მინიმუმ ერთი გვერდი არსებობდეს.
  const totalPages = Math.max(1, Math.ceil(filteredCountries.length / perPage));
  // slice იღებს მხოლოდ მიმდინარე გვერდისთვის საჭირო 12 ქვეყანას.
  const visibleCountries = filteredCountries.slice((page - 1) * perPage, page * perPage);

  // ძებნის, კონტინენტის ან დალაგების წესის შეცვლისას მომხმარებელი პირველ გვერდზე ბრუნდება.
  useEffect(() => {
    setPage(1);
  }, [submittedSearch, region, sort]);

  // ფორმის გაგზავნის ფუნქცია. ის ამუშავებს ძებნის ღილაკზე დაჭერას ან Enter-ის გამოყენებას.
  function handleSearchSubmit(event) {
    // preventDefault აჩერებს ფორმის სტანდარტულ გაგზავნას და გვერდის გადატვირთვას.
    event.preventDefault();
    // აკრეფილ ტექსტს ვადასტურებთ და მას filteredCountries გამოიყენებს ძებნისთვის.
    setSubmittedSearch(search);
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero total={countries.length} />
      <main id="countries" className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">აღმოაჩინე ქვეყნები</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">რომელ ქვეყანას ეძებ?</h2>
            <p className="mt-2 text-sm text-slate-500">ჩაწერე ქვეყნის სახელი ინგლისურად ან ქართულად, მაგალითად: Georgia.</p>
          </div>
          <div className="hidden items-center gap-2 text-sm text-slate-400 md:flex"><Users size={16} /> მსოფლიოს მონაცემები</div>
        </div>

        <SearchBar value={search} onChange={setSearch} onSubmit={handleSearchSubmit} />
        <FilterPanel region={region} onRegionChange={setRegion} sort={sort} onSortChange={setSort} count={filteredCountries.length} />

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading ? <Loader /> : error ? <ErrorMessage message={error} onRetry={() => setRetry((v) => v + 1)} /> :
            visibleCountries.length ? visibleCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} onSelect={setSelectedCountry} />
            )) : (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                <Globe2 className="mx-auto text-slate-300" size={38} />
                <p className="mt-4 font-bold text-slate-700">შედეგი ვერ მოიძებნა</p>
                <p className="mt-1 text-sm text-slate-500">შეცვალე საძიებო სიტყვა ან ფილტრი.</p>
                <button onClick={() => { setSearch(""); setSubmittedSearch(""); setRegion("ყველა კონტინენტი"); }} className="mt-4 text-sm font-bold text-indigo-600 hover:text-indigo-800">ფილტრების გასუფთავება</button>
              </div>
            )}
        </div>

        {!loading && !error && filteredCountries.length > 0 && (
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        )}
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-center text-xs text-slate-400 sm:flex-row sm:justify-between sm:text-left lg:px-8">
          <span>© 2026 Worldly — აღმოაჩინე მსოფლიო.</span>
          <span>მონაცემების წყარო: REST Countries API</span>
        </div>
      </footer>
      <DetailsModal country={selectedCountry} onClose={() => setSelectedCountry(null)} />
    </div>
  );
}