// Los bancos, los tipos de cuenta y la limpieza del número de cuenta, iguales
// que en la ficha de TeRRa.
//
// Copiado de `src/utils/banks.js` de TeRRaAdmin.

export const CASH_BANK_CODE = 'EFE'

export const BANKS = [
  { code: '012', name: 'Banco del Estado de Chile' },
  { code: '001', name: 'Banco de Chile' },
  { code: '037', name: 'Banco Santander' },
  { code: '016', name: 'Banco de Crédito e Inversiones/Mach' },
  { code: '504', name: 'Banco BBVA' },
  { code: '027', name: 'Banco Corpbanca' },
  { code: '028', name: 'Banco BICE' },
  { code: '055', name: 'Banco Consorcio' },
  { code: '507', name: 'Banco del Desarrollo' },
  { code: '051', name: 'Banco Falabella' },
  { code: '009', name: 'Banco Internacional' },
  { code: '039', name: 'Banco Itaú Chile' },
  { code: '053', name: 'Banco Ripley' },
  { code: '031', name: 'HSBC Bank (Chile)' },
  { code: '014', name: 'Scotiabank / Sud Americano' },
  { code: '730', name: 'Tenpo' },
  { code: '875', name: 'Mercado Pago' },
  { code: '672', name: 'Coopeuch' },
  { code: '732', name: 'Caja Los Andes (Tapp)' },
]

export const ACCOUNT_TYPE_RUT = 3

// Los tipos de una cuenta que no es la Cuenta RUT, que tiene su propia opción.
export const ACCOUNT_TYPES = [
  { value: '0', label: 'Cuenta corriente' },
  { value: '1', label: 'Cuenta vista' },
]

// El número de cuenta solo con sus dígitos y sin los ceros de la izquierda
// ("00-123-45678-09" → "1234567809"): la gente lo copia como se lo muestra su
// banco, y para pagar basta el número.
export function cleanAccountNumber(value) {
  return String(value ?? '').replace(/\D/g, '').replace(/^0+/, '')
}

export const isBankCode = (code) => BANKS.some((b) => b.code === code)
