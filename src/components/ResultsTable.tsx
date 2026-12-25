import { results } from "../lance-results";

export function ResultsTable() {
  return (
    <div className="space-y-12">
      <p className="text-lg text-muted sm:text-xl">
        Bold indicates the better point estimate. n is the number of evaluated rows.
      </p>
      {["R² | higher is better", "MAE | lower is better", "P1mag (%) | higher is better"].map(
        (label, index) => (
          <table
            key={label}
            className="w-full text-[.9375rem] min-[360px]:text-base min-[410px]:text-lg sm:text-xl tabular-nums [&_strong]:font-semibold [&_th]:px-1 [&_th]:py-3 [&_td]:px-1 [&_td]:py-3"
          >
            <caption className="pb-4 text-left text-xl font-medium sm:text-2xl">{label}</caption>
            <thead className="border-y border-ink text-right">
              <tr>
                <th scope="col" className="text-left">
                  Target / cohort
                </th>
                <th scope="col">CatPred</th>
                <th scope="col" className="whitespace-nowrap">
                  LANCE-7R
                </th>
              </tr>
            </thead>
            <tbody className="text-right">
              {results.map((row) => {
                const metric = row.metrics[index];
                return (
                  <tr
                    key={row.target + row.cohort}
                    className={
                      row.cohort === "Heldout"
                        ? "border-t border-ink bg-zinc-100"
                        : "border-t border-rule"
                    }
                  >
                    <th scope="row" className="text-left font-normal">
                      {row.target} | {row.cohort}
                      <span className="block text-sm text-muted sm:text-base">
                        n = {row.n.toLocaleString("en-US")}
                      </span>
                    </th>
                    <td>{metric.favorable ? metric.catpred : <strong>{metric.catpred}</strong>}</td>
                    <td>{metric.favorable ? <strong>{metric.lance}</strong> : metric.lance}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ),
      )}
    </div>
  );
}
