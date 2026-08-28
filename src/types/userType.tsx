export interface FormItem {
  title: string;
  form: string;
  id: number;
}

export interface User {
  email: string;
  pseudo: string;
  forms: FormItem[];
  title: FormItem[];
}
