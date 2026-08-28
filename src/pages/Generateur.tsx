import "../assets/css/Generateur.css";
import Apercu from "../components/Apercu";
import Form from "../components/Form";
import { useFormBuilder } from "../hook/useFormBuilder.tsx";

export default function Generateur() {
  const formBuilder = useFormBuilder();

  return (
    <main>
      <section className="main-contenus">
        <Form formBuilder={formBuilder} />
        <Apercu baseForm={formBuilder.baseForm} />
      </section>
    </main>
  );
}
