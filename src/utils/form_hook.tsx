import { useNavigate } from "react-router-dom";

export function useEditForm() {
  const nav = useNavigate();

  const editForm = (id: number) => {
    nav(`/?id=${id}`);
  };

  return { editForm };
}
