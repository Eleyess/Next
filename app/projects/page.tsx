import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Projects() {
  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <h1 className="text-center mb-4">My Projects</h1>

        <div className="row">

          {/* Project 1 */}
          <div className="col-md-6 mb-4">
            <div className="card shadow">
              
              <Image
                src="/project.png"
                alt="project"
                width={500}
                height={300}
                className="card-img-top"
              />

              <div className="card-body">
                <h5 className="card-title">Todo App</h5>
                <p className="card-text">
                  Simple task manager built with React.
                </p>

                <button className="btn btn-outline-primary">
                  View Project
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}