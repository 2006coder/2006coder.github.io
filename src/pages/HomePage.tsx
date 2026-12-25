import { LanceMotion } from "../components/LanceMotion";
import { title } from "../styles";
import { Link } from "../components/Link";
import { WorkPage } from "./WorkPage";

export function HomePage() {
  return (
    <>
      <section id="hello" className="hero">
        <h1 className="text-[clamp(2.75rem,14vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.045em] md:text-[clamp(4.25rem,7.8vw,7rem)]">
          Hello,
          <br />
          <span className="md:hidden">I am Bach.</span>
          <span className="hidden md:inline">I’m Bach.</span>
        </h1>
        <div>
          <p className="max-w-[34ch] text-[clamp(1.25rem,5.4vw,1.5rem)] leading-[1.38] tracking-tight text-ink md:text-[1.875rem] lg:text-[2.25rem]">
            I build machine learning systems for molecular modeling, medical imaging, and robotics.
          </p>
          <p className="max-w-[42ch] text-lg leading-normal text-muted md:text-[1.625rem]">
            I study computer science at Earlham College, with minors in physics and mathematics.
          </p>
          <div className="flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2 md:justify-start md:gap-x-10">
            <Link href="/#work" className="py-2 text-lg font-medium md:text-[1.625rem]">
              Explore my work
            </Link>
            <Link
              href="/bach-pham-resume.pdf"
              newTab
              variant="secondary"
              className="py-2 text-base md:text-[1.375rem]"
            >
              Résumé
            </Link>
          </div>
        </div>
        <LanceMotion />
      </section>

      <WorkPage />
      <section
        id="education"
        className="grid gap-8 border-t border-rule py-10 lg:grid-cols-[35%_1fr] lg:gap-14"
      >
        <div>
          <h2 className="mb-4 text-[2rem] md:mb-7 font-medium tracking-tight md:text-5xl">Education</h2>
          <p className="text-ink">Earlham College, Class of 2028</p>
          <p className="mb-5 text-muted">Computer Science, Honors Program</p>
          <p className="tabular-nums">
            Cumulative GPA 3.98 / 4.00
            <br />
            Fall 2026 GPA 4.00 / 4.00
          </p>
          <Link href="/bach-pham-transcript.pdf" newTab className="mt-4 inline-block py-2">
            View my transcript
          </Link>
        </div>
        <div>
          <h3 className="mb-4 text-xl md:mb-6 font-medium leading-snug tracking-tight md:text-3xl">
            Selected coursework through Fall 2026
          </h3>
          <ul className="divide-y divide-rule">
            {[
              ["Quantum Mechanics", "A"],
              ["Modern Physics", "A"],
              ["AI & Machine Learning", "A+"],
              ["Image Classification with ML", "A+"],
              ["Algorithms", "A+"],
              ["Data Structures", "A+"],
              ["Principles of Computer Organization", "A+"],
              ["Networks & Networking", "A"],
              ["Principles of Chemistry", "A+"],
              ["Differential Equations", "A+"],
              ["Linear Algebra", "A+"],
              ["Multivariate Calculus (Calc 3)", "A"],
            ].map(([course, grade]) => (
              <li key={course} className="flex justify-between gap-4 py-3 text-pretty">
                <span>{course}</span>
                <span className="shrink-0 font-medium text-ink">{grade}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="skills" className="border-t border-rule pt-6">
        <h2 className={title}>Skills</h2>
        <dl className="grid gap-10 md:grid-cols-2">
          {[
            ["Deep Learning", "PyTorch, TensorFlow, Keras, Hugging Face"],
            ["Computer Vision", "OpenCV, MediaPipe, Nerfstudio, COLMAP"],
            ["Data Science", "NumPy, Pandas, Scikit-learn, Matplotlib, SageMath"],
            ["Development", "Python, JavaScript, React, C/C++"],
            ["Tools & Systems", "Git, Linux, Docker, CUDA, Slurm job scheduling (sbatch)"],
          ].map(([category, skills]) => (
            <div key={category}>
              <dt className="mb-3 text-2xl font-medium tracking-tight text-ink md:text-3xl">
                {category}
              </dt>
              <dd>{skills}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
