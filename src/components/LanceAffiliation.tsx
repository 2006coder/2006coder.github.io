import { Link } from "./Link";

export function LanceAffiliation() {
  return (
    <div className="mt-3">
      <p>
        <strong className="font-semibold">University of Maryland</strong>
      </p>
      <p className="text-balance leading-snug">
        <Link
          newTab
          variant="secondary"
          href="https://chbe.umd.edu/research/laboratory-molecular-thermodynamic-modeling"
        >
          Laboratory of Molecular and Thermodynamic Modeling
        </Link>
      </p>
      <p className="mt-2 text-base text-muted md:text-[1.375rem]">
        <strong className="font-semibold">First author</strong>, manuscript in revision
      </p>
    </div>
  );
}
