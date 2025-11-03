import { FormToggle } from "./form-toggle"

export function FormToggleDemo() {
  return (
    <div className="space-y-8 p-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Login Page Toggle</h3>
        <FormToggle 
          currentPage="login" 
          loginHref="/auth/login" 
          registerHref="/auth/register" 
        />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-4">Register Page Toggle</h3>
        <FormToggle 
          currentPage="register" 
          loginHref="/auth/login" 
          registerHref="/auth/register" 
        />
      </div>
    </div>
  )
}