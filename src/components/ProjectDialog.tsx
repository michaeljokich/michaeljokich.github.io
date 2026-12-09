import { useEffect, useRef, type MouseEvent } from 'react';
import type { Project } from '../data/projects';

type ProjectDialogProps = {
  project: Project | null;
  onClose: () => void;
}

// A detail view built on the browser's native <dialog> element.
// showModal() gives us, for free: a backdrop, Escape to close,
// focus kept inside the dialog, and focus returned to the
// "Read more" button when it closes.
function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Sync the browser dialog with React state:
  // a project means "open", null means "closed".
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  // A click on the backdrop lands on the <dialog> itself,
  // because the inner wrapper covers all of its content area.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) onClose();
  }

  // Skip the main image in the gallery when a video is shown:
  // the video's poster already is that image.
  const images = project
    ? [
        ...(project.image && !project.videos?.some((v) => v.poster === project.image)
          ? [{ src: project.image, alt: project.imageAlt ?? '' }]
          : []),
        ...(project.gallery ?? []),
      ]
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={handleClick}
    >
      {project && (
        <div className="project-dialog-body">
          <button type="button" className="dialog-close" onClick={onClose} aria-label="Close">
            ×
          </button>

          <h3 id="project-dialog-title">{project.title}</h3>

          <h4>Problem</h4>
          <p>{project.problem}</p>

          {project.built && (
            <>
              <h4>{project.builtLabel ?? 'What I built'}</h4>
              <p>{project.built}</p>
            </>
          )}


          {project.role && (
            <>
              <h4>My role</h4>
              <p>{project.role}</p>
            </>
          )}

          {project.safety && (
            <>
              <h4>Safety features</h4>
              <ul>
                {project.safety.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {project.result && (
            <>
              <h4>Result</h4>
              <p>{project.result}</p>
            </>
          )}

          {project.videos?.map((video) => (
            <figure key={video.src} className="dialog-video-figure">
              <video
                className="dialog-video"
                src={video.src}
                poster={video.poster}
                controls
                muted={!video.hasAudio}
                playsInline
                preload="none"
              />
              {video.caption && <figcaption>{video.caption}</figcaption>}
            </figure>
          ))}

          {images.length > 0 && (
            <div className="dialog-gallery">
              {images.map((img) => (
                <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
              ))}
            </div>
          )}

          {project.links && (
            <div className="dialog-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}

          <ul className="dialog-tech" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}

export default ProjectDialog;
