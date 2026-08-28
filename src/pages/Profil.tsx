import { useAuth } from "../context/AuthContext.tsx";
import { useEditForm } from "../utils/formUtils.tsx";

function Profil() {
  const { userData } = useAuth();
  const { editForm } = useEditForm();

  if (!userData) return null;

  return (
    <section className="profil_page">
      <div className="profil_carte">
        <div className="profil_base">
          <div className="avatar_placeholder">
            <img src="" alt="" />
          </div>

          <div className="profil_infos">
            <h2>Bienvenue, {userData.pseudo}</h2>
            <p>Gérez vos informations ici.</p>
          </div>
        </div>
        <div className="profil_form">
          <h2>Vos Formulaire</h2>
          <div className="card-container">
            {userData.forms && userData.forms.length > 0 ? (
              userData.forms.map((form) => (
                <div className="card" key={form.id}>
                  <div className="card-header">
                    <h3>{form.title || "Formulaire sans titre"}</h3>
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      onClick={() => editForm(form.id)}
                      title="Éditer"
                    >
                      {userData.forms.length}
                    </button>

                    <button
                      type="button"
                      className="btn-danger"
                      title="Supprimer"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <p>Aucun formulaire enregistré pour le moment.</p>
                <button>Créer un formulaire</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profil;
