import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <div>
      <Navbar />

      <div className="container text-center mt-5">

        <h1>Contact Me</h1>

        <div className="card mx-auto mt-4 p-4 shadow" style={{ maxWidth: "400px" }}>
          <p>Email: yourmail@gmail.com</p>
          <p>Phone: +216 XX XXX XXX</p>
        </div>

      </div>
    </div>
  );
}