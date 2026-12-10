import { EVENTS } from "@/lib/hosa-config";
import { eventStats } from "./stats";

const roundOne = (q: number | null, m: number | null) => (q === null ? "Skills only" : `${q} questions, ${m} min`);

export function EventsTable() {
  const st = eventStats();
  return (
    <section id="events" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-4 md:grid-cols-12 md:gap-12">
          <h2 className="display text-[40px] md:col-span-6 md:text-[56px]">Sixteen events, one way to practise them</h2>
          <p className="max-w-[46ch] self-end text-[16.5px] text-ink/75 md:col-span-5 md:col-start-8">
            {st.ready} events have their rating sheets in. The other {st.total - st.ready} are listed so you can see what is coming; their details are marked until they are converted.
          </p>
        </div>

        <table className="mt-12 w-full border-collapse text-left text-[15px]">
          <caption className="sr-only">HOSA Health Science events covered by Rounds</caption>
          <thead className="sr-only md:table-header-group">
            <tr className="border-y border-line text-[13px] text-muted">
              <th scope="col" className="py-3 pr-4 font-medium">Event</th>
              <th scope="col" className="py-3 pr-4 font-medium">Category</th>
              <th scope="col" className="py-3 pr-4 font-medium">Team size</th>
              <th scope="col" className="py-3 pr-4 font-medium">Round One</th>
              <th scope="col" className="py-3 pr-4 text-right font-medium">Skills</th>
              <th scope="col" className="py-3 pl-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {EVENTS.map((e) => {
              const ready = !e.placeholder;
              const cell = "block md:table-cell md:py-3.5 md:pr-4";
              const lab = "before:mr-2 before:text-[13px] before:text-muted before:content-[attr(data-label)] md:before:content-none";
              return (
                <tr key={e.slug} className="block border-b border-line py-4 first:border-t md:table-row md:py-0 md:first:border-t-0">
                  <th scope="row" className={`${cell} text-[16px] font-medium`}>{e.name}</th>
                  <td data-label="Category" className={`${cell} ${lab} text-ink/80`}>{e.category}</td>
                  <td data-label="Team size" className={`${cell} ${lab} text-ink/80`}>{ready ? e.teamSize : "To confirm"}</td>
                  <td data-label="Round One" className={`${cell} ${lab} num text-ink/80 md:whitespace-nowrap`}>{ready ? roundOne(e.roundOne.questions, e.roundOne.minutes) : "To confirm"}</td>
                  <td data-label="Skills" className={`${cell} ${lab} num text-ink/80 md:whitespace-nowrap md:text-right`}>{ready ? e.skills.length : "None yet"}</td>
                  <td data-label="Status" className={`${cell} ${lab} md:whitespace-nowrap md:pl-4 md:pr-0`}>
                    <span className="inline-flex items-center gap-2 text-[14px]">
                      <span className={`h-2 w-2 rounded-full ${ready ? "bg-teal" : "bg-line"}`} aria-hidden />
                      {ready ? "Rating sheets in" : "Not converted yet"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
