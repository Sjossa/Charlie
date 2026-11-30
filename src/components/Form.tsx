import type { useFormBuilder } from "../hook/useFormBuilder.tsx";

interface FormProps {
  formBuilder: ReturnType<typeof useFormBuilder>;
}

function Form({ formBuilder }: FormProps) {
  const {
    formAction,
    baseForm,
    addInput,
    updateValue,
    isPending,
    changeForm,
    changeFormMoins,
    connected,
    saveCharacter,
    title,
    setTitle,
    setform,
    formvalue,
    setFormvalue,
    compteur,
    isNextDisabled,
  } = formBuilder;

  return (
    <div className="main-contenus-forms">
      <form action={formAction} className="form-generation">
        <fieldset>
          <legend></legend>

          {connected && (
            <div className="form_chang">
              <button
                type="button"
                onClick={changeFormMoins}
                disabled={compteur === -1}
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={changeForm}
                disabled={isNextDisabled}
              >
                Suivant
              </button>
            </div>
          )}

          {connected && (
            <div>
              <label htmlFor="choix_form">
                Choisissez quel type de formulaire afficher :
              </label>
              <select
                name="choix_form"
                id="choix_form"
                className="choix_forme"
                onChange={(e) => setform(e.target.value)}
              >
                <option value="vide">Vos formulaires vides</option>
                <option value="caractères">
                  Vos formulaires de caractères
                </option>
              </select>
            </div>
          )}

          {connected && (
            <input
              type="text"
              placeholder="veuillez donnez un titre a votre formulaire"
              name="titre"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          )}

          {baseForm.map((champActuel, index) => (
            <div key={index} className="champ">
              <label> {champActuel.label} </label>
              <input
                type={champActuel.type}
                name={champActuel.name}
                value={champActuel.value || ""}
                onChange={(e) => {
                  updateValue(index, e.target.value);
                  setFormvalue(e.target.value);
                }}
              />
            </div>
          ))}

          <div className="champ">
            <label>Ajouter une categories</label>
            <input
              type="text"
              placeholder="Veuillez donner le nom de l'input"
              name="nom_Input"
            />
            <button formAction={addInput}>Ajouter input</button>
          </div>

          {!connected && (
            <p className="text-sm color-warning">
              🔒 Connectez-vous pour activer la sauvegarde.
            </p>
          )}
          <button
            disabled={!connected || isPending || title === ""}
            formAction={formAction}
          >
            {isNextDisabled
              ? "Mettre a jour le formulaire"
              : "Sauvegarder le modèle de formulaire"}
          </button>

          <button
            disabled={
              !connected || isPending || formvalue === "" || title === ""
            }
            formAction={saveCharacter}
          >
            {isNextDisabled
              ? "Mettre a jour le Personnage"
              : "Sauvegarder le Personnage"}
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default Form;
