import { title, heading, meta } from "../styles";
import { Link } from "../components/Link";
import preview from "../assets/sysadmin/faraday-monitor-preview.webp";
import monitor from "../assets/sysadmin/faraday-monitor.webp";
import faraday from "../assets/sysadmin/faraday.webp";

export function SysadminPage() {
  return (
    <>
      <Link href="/#sysadmin">Back to systems administration overview</Link>
      <h1 className={title}>Systems administration at Earlham</h1>
      <p className={meta}>Student systems administrator since February 2025</p>
      <p>
        I maintain Linux systems for STEM courses and research at Earlham College.
        On Faraday, the college’s GPU cluster, I work across JupyterHub, the Slurm
        scheduler, and the shared filesystems that students use for code and datasets.
      </p>
      <figure className="my-9">
        <Link href={monitor}>
          <img
            className="w-full"
            src={preview}
            width="1600"
            height="1108"
            alt="Faraday terminal monitoring view showing CPU activity, memory, disks, and running processes."
          />
        </Link>
        <figcaption className={meta}>
          A look at Faraday from my terminal. Select the image to view it at full
          resolution.
        </figcaption>
      </figure>
      <h2 className={heading}>Why a GPU notebook started without a GPU</h2>
      <p className="mb-6">
        Students could select a GPU profile in JupyterHub, but the job submitted to
        Slurm was missing the GPU request. I corrected the batch directive, confirmed
        that the session could see an NVIDIA RTX A5000, and ran a CUDA operation in
        PyTorch to verify the allocation from inside the notebook.
      </p>
      <p>
        A separate startup failure came from a duplicate BatchSpawner wrapper.
        JupyterHub was polling the wrong port while waiting for the notebook server.
        I removed the extra wrapper and verified that a fresh GPU session opened
        in JupyterLab.
      </p>
      <figure className="my-9">
        <Link href={faraday}>
          <img
            className="w-full"
            src={faraday}
            width="1326"
            height="938"
            loading="lazy"
            alt="GPU status check on Faraday showing two NVIDIA RTX A5000 GPUs and CUDA 12.4."
          />
        </Link>
        <figcaption className={meta}>
          Faraday’s GPU status display shows two NVIDIA RTX A5000 GPUs and CUDA 12.4 support.
        </figcaption>
      </figure>

      <h2 className={heading}>Tracing Git failures to network storage</h2>
      <p className="mb-6">
        Git clones on Faraday failed with a permission error while flushing writes to
        shared storage. I traced the failure to an NFS re-export. The compute nodes
        were reaching the filesystem through an intermediary server.
      </p>
      <p className="mb-6">
        I corrected the return route and switched two compute nodes to direct NFS 4.2
        mounts. I applied the same change to the third node when it came back online.
        Fresh clones and full Git integrity checks passed on all three. On the final
        node, I verified all 428 objects in a fresh clone of Imagenette.
      </p>
      <p>
        Across Faraday, Hopper, and Hamilton, I configured ten remote mounts to connect
        on first access so an unavailable share would no longer hold up boot. I tested
        reads and writes on all ten and restored persistent access to home directories
        on two backup servers.
      </p>

      <h2 className={heading}>Shared environments for machine learning</h2>
      <p className="mb-6">
        I built separate CUDA 12.4 environments for PyTorch and TensorFlow and registered
        them as Jupyter kernels. Students can switch frameworks without rebuilding their
        software stack. I pinned NumPy below 2.0 in the TensorFlow environment to preserve
        GPU compatibility and documented the repair procedure.
      </p>
      <p>
        I packaged Python 3.13 as an environment module on Faraday and Pollock. I also
        restored the shared Ollama installation for research and verified model download
        and GPU inference inside a Slurm job.
      </p>

      <h2 className={heading}>Certificate automation and GitLab isolation</h2>
      <p className="mb-6">
        My first certificate renewal required manually updating DNS records. I automated
        wildcard TLS renewal with Certbot and authenticated RFC 2136 DNS updates using
        BIND TSIG keys, then tested the renewal process.
      </p>
      <p className="mb-6">
        After a GitLab upgrade, I resolved a Web IDE security warning by restoring
        separation between the main application and the extension host. I verified
        that the editor asset loaded from the dedicated host and was no longer
        served from the application’s origin.
      </p>
      <p className="my-9">
        <Link href="/librechat">How I run GPU inference for Earlham’s LibreChat</Link>
      </p>
      <div className="my-9">
        <Link href="/#sysadmin">Back to systems administration overview</Link>
      </div>
    </>
  );
}
