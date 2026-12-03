export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Email is required"
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return "Please enter a valid email address"
  return undefined
}

export function validatePassword(password: string): string | undefined {
  if (!password) return "Password is required"
  if (password.length < 6) return "Password must be at least 6 characters"
  return undefined
}

export function validateStrongPassword(password: string): string | undefined {
  if (!password) return "Password is required"
  if (password.length < 8) return "Password must be at least 8 characters"
  return undefined
}

export function validateFullName(name: string): string | undefined {
  if (!name.trim()) return "Full name is required"
  if (name.trim().length < 2) return "Full name must be at least 2 characters"
  return undefined
}

export function validateOptionalUrl(url: string): string | undefined {
  if (!url.trim()) return undefined
  try {
    new URL(url.trim())
    return undefined
  } catch {
    return "Please enter a valid URL (must start with http:// or https://)"
  }
}
