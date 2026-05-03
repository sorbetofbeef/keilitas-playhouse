export const emailRegex = (email: string) => {
  const emailTest =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i
  const ok = emailTest.test(email)
  return ok
}

export const usernameRegex = (username: string) => {
  const usernameTest = /^[a-zA-Z][a-zA-Z0-9_]{2,20}$/
  const ok = usernameTest.test(username)
  return ok
}

export const passwordRegex = (password: string) => {
  const passwordErrors = {
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  }

  // checking uppercase letters
  const uppercaseRegex = /[A-Z]/g
  if (uppercaseRegex.test(password)) {
    passwordErrors.uppercase = false
  } else {
    passwordErrors.uppercase = true
  }

  // checking lowercase letters
  const lowercaseRegex = /[a-z]/g
  if (lowercaseRegex.test(password)) {
    passwordErrors.lowercase = false
  } else {
    passwordErrors.lowercase = true
  }

  // checking the number
  const numbersRegex = /[0-9]/g
  if (numbersRegex.test(password)) {
    passwordErrors.number = false
  } else {
    passwordErrors.number = true
  }

  // checking special
  const specialRegex = /[@$!%*?&]/g
  if (specialRegex.test(password)) {
    passwordErrors.special = false
  } else {
    passwordErrors.special = true
  }

  return passwordErrors
}
