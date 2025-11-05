import "./styles.css";
import { UserEditForm, UserEditFormValues } from "./components/user/UserEditForm";

export default function App() {
  const handleSubmit = (values: UserEditFormValues) => {
    console.log("Form submitted with values:", values);
    alert(`Form submitted!\n\nName: ${values.name}\nEmail: ${values.email}\nCountry: ${values.country}\nLanguage: ${values.language}`);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">User Profile</h1>
          <p className="text-muted-foreground mt-2">
            Edit your profile information below.
          </p>
        </div>
        <div className="bg-card rounded-lg border p-6">
          <UserEditForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}
