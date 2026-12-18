const names = [
  "Phanes & Spaces Inc.",
  "schematiq",
  "MEMENTO",
  "Sprig & Sky",
  "Chapter & Co Books",
  "CuraAid+",
  "Crowd Zero",
  "Wilderness Watchers Foundation",
];

export default function ClientWordmarks() {
  return (
    <section className="bg-white pb-16 md:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
          Our <span className="italic">Clients</span>
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-14 sm:gap-x-10 sm:gap-y-12 md:grid-cols-4">
          {names.map((n) => (
            <div key={n} className="flex min-h-16 items-center justify-center text-center font-sans text-sm font-semibold tracking-tight text-zinc-800 sm:h-20 sm:text-base">
              {n}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
