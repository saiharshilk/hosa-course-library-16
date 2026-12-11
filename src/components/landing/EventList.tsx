import { EVENTS } from "@/lib/hosa-config";

/* All sixteen events, from the event data. Unconverted events say so instead of guessing. */

export function EventList() {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">HOSA Health Science events covered by Rounds</caption>
      <thead>
        <tr className="border-y border-ink/10 text-[12.5px] text-muted">
          <th scope="col" className="py-2 pl-5 pr-3 font-normal">Event</th>
          <th scope="col" className="hidden py-2 pr-3 font-normal sm:table-cell">Round One</th>
          <th scope="col" className="py-2 pr-5 text-right font-normal">Skills</th>
        </tr>
      </thead>
      <tbody>
        {EVENTS.map((e) => {
          const ready = !e.placeholder;
          return (
            <tr key={e.slug} className="border-b border-ink/8 text-[13.5px] last:border-b-0">
              <th scope="row" className="py-[4px] pl-5 pr-3 font-medium text-ink">
                <span className="flex items-center gap-2.5">
                  <span className={`h-[7px] w-[7px] shrink-0 rounded-full ${ready ? "bg-teal" : "border border-ink/30"}`} aria-hidden />
                  <span>{e.name}</span>
                  {!ready && <span className="whitespace-nowrap text-[12px] font-normal text-muted">not converted yet</span>}
                </span>
              </th>
              <td className="num hidden whitespace-nowrap py-[4px] pr-3 text-ink/75 sm:table-cell">
                {!ready ? "To confirm" : e.roundOne.questions === null ? "Skills only" : `${e.roundOne.questions} questions in ${e.roundOne.minutes} min`}
              </td>
              <td className="num whitespace-nowrap py-[4px] pr-5 text-right text-ink/75">{ready ? e.skills.length : "None yet"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
