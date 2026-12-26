import type { Text } from '@/lib/i18n';

/**
 * The page "See the app, step by step": one story, from the visitor who arrives to the person who runs the platform.
 * Every picture is a screen of the real app (Tenshi Frontend 2.2) with invented companies, one per language, in
 * `public/app/<en|es>/<name>.webp`. Each step says who does it, where they click and what they see.
 */

/** Who is using the app in a step; it gives the badge its color. */
export type Side = 'visitor' | 'company' | 'agency' | 'platform';

/** A numbered dot over the picture: `at` is [left, top] in percent, and Spanish has its own when the words move it. */
export type Spot = { at: [number, number]; atEs?: [number, number]; text: Text };

export type Picture = { name: string; width: number; height: number; alt: Text };

export type Step = {
  id: string;
  side: Side;
  /** The role as the app names it, and after the dot the person and the company. */
  who: Text;
  title: Text;
  /** The clicks, in order. */
  go: Text[];
  see: Text;
  picture: Picture;
  /** The same screen on a phone. */
  phone?: Picture;
  spots?: Spot[];
};

export type Chapter = { id: string; title: Text; steps: Step[] };

const WIDE = { width: 1600, height: 900 };
const TALL = { width: 1600, height: 1000 };
const PHONE = { width: 780, height: 1688 };

export const CHAPTERS: Chapter[] = [
  {
    id: 'visitor',
    title: { en: 'A visitor arrives', es: 'Llega un visitante' },
    steps: [
      {
        id: 'landing',
        side: 'visitor',
        who: { en: 'Someone with no account yet', es: 'Alguien que todavía no tiene cuenta' },
        title: { en: 'Open the page', es: 'Abre la página' },
        go: [{ en: 'Your web address', es: 'La dirección de tu web' }],
        see: {
          en: 'What you sell, a look at the app and one clear button to start. On a phone, the same page.',
          es: 'Qué vendes, cómo se ve la app y un botón claro para empezar. En el teléfono, la misma página.',
        },
        picture: {
          name: 'landing',
          ...TALL,
          alt: {
            en: 'Home page of Huellas, an app for veterinary clinics, with the button «Create your account»',
            es: 'Página de inicio de Huellas, una app para veterinarias, con el botón «Crea tu cuenta»',
          },
        },
        phone: {
          name: 'landing-phone',
          ...PHONE,
          alt: { en: 'The home page of Huellas on a phone', es: 'La página de inicio de Huellas en un teléfono' },
        },
        spots: [
          { at: [68, 9.6], atEs: [67, 9.6], text: { en: 'The language', es: 'El idioma' } },
          { at: [78, 9.6], atEs: [79.4, 9.6], text: { en: 'Sign in, for who already has an account', es: 'Entrar, para quien ya tiene cuenta' } },
          { at: [4.6, 75.4], text: { en: 'The button to start', es: 'El botón para empezar' } },
        ],
      },
      {
        id: 'prices',
        side: 'visitor',
        who: { en: 'Someone with no account yet', es: 'Alguien que todavía no tiene cuenta' },
        title: { en: 'Compare the prices', es: 'Compara los precios' },
        go: [{ en: 'The page of plans and prices', es: 'La página de planes y precios' }],
        see: {
          en: 'Your plans side by side, with what each one includes. You write the names, the prices and the limits.',
          es: 'Tus planes uno al lado del otro, con lo que trae cada uno. Tú pones los nombres, los precios y los límites.',
        },
        picture: {
          name: 'prices',
          ...TALL,
          alt: {
            en: 'Page «Plans and prices» with three plans: Basic, Clinic and Network',
            es: 'Página «Planes y precios» con tres planes: Básico, Clínica y Red',
          },
        },
      },
      {
        id: 'sign-up',
        side: 'visitor',
        who: { en: 'The person who will own the company', es: 'La persona que será dueña de la empresa' },
        title: { en: 'Create the account and the company', es: 'Crea la cuenta y la empresa' },
        go: [
          { en: 'Create your account', es: 'Crea tu cuenta' },
          { en: 'The link in the email', es: 'El enlace del correo' },
          { en: 'Name of the company', es: 'Nombre de la empresa' },
        ],
        see: {
          en: 'A short form that says what the password needs. After the company has a name, that person is its owner.',
          es: 'Un formulario corto que dice qué necesita la contraseña. Al ponerle nombre a la empresa, esa persona queda como dueña.',
        },
        picture: {
          name: 'sign-up',
          ...TALL,
          alt: {
            en: 'Screen «Create your account» with first name, last name, email and password',
            es: 'Pantalla «Crea tu cuenta» con nombre, apellido, correo y contraseña',
          },
        },
      },
    ],
  },
  {
    id: 'plan',
    title: { en: 'The company pays', es: 'La empresa paga' },
    steps: [
      {
        id: 'choose-plan',
        side: 'company',
        who: { en: 'Company owner · Rivera Garage', es: 'Dueño de la empresa · Taller Rivera' },
        title: { en: 'Choose a plan', es: 'Elige un plan' },
        go: [
          { en: 'Subscription', es: 'Suscripción' },
          { en: 'Choose a plan', es: 'Elegir un plan' },
        ],
        see: {
          en: 'Everyone starts on the free plan. Moving up adds people, files and AI credits, by the month or by the year.',
          es: 'Todos empiezan en el plan gratis. Subir de plan suma personas, archivos y créditos de IA, por mes o por año.',
        },
        picture: {
          name: 'choose-plan',
          ...WIDE,
          alt: {
            en: 'Screen «Choose a plan» with Free, Pro at 7 dollars and Agency at 29 dollars per month',
            es: 'Pantalla «Elegir un plan» con Gratis, Pro a 7 dólares y Agencia a 29 dólares al mes',
          },
        },
      },
      {
        id: 'pay',
        side: 'company',
        who: { en: 'Company owner · Rivera Garage', es: 'Dueño de la empresa · Taller Rivera' },
        title: { en: 'Check the order and pay', es: 'Revisa el pedido y paga' },
        go: [
          { en: 'Choose Pro', es: 'Elegir Pro' },
          { en: 'Pay', es: 'Pagar' },
        ],
        see: {
          en: 'Here the payment is a test and charges nothing, so you can try it at home. The receipt stays in Subscription, Receipts.',
          es: 'Aquí el pago es de prueba y no cobra nada, así puedes practicar. El recibo queda en Suscripción, Recibos.',
        },
        picture: {
          name: 'pay',
          ...WIDE,
          alt: {
            en: 'Screen «Checkout» with the order of the Pro plan, the test payment and the button «Pay $7»',
            es: 'Pantalla «Pagar» con el pedido del plan Pro, el pago de prueba y el botón «Pagar 7 US$»',
          },
        },
        spots: [
          { at: [17, 28.4], text: { en: 'What is bought and the total', es: 'Qué se compra y el total' } },
          { at: [49.7, 26.8], text: { en: 'How to pay', es: 'Cómo se paga' } },
          { at: [63, 59], text: { en: 'A coupon, if there is one', es: 'Un cupón, si hay' } },
          { at: [50, 66.2], text: { en: 'The button to pay', es: 'El botón para pagar' } },
        ],
      },
    ],
  },
  {
    id: 'team',
    title: { en: 'The team comes in', es: 'Entra el equipo' },
    steps: [
      {
        id: 'invite',
        side: 'company',
        who: { en: 'Company owner · Lucy Moore, Luna Bakery', es: 'Dueño de la empresa · Lucía Mora, Panadería Luna' },
        title: { en: 'Invite a person', es: 'Invita a una persona' },
        go: [
          { en: 'Company', es: 'Empresa' },
          { en: 'Invite', es: 'Invitar' },
        ],
        see: {
          en: 'An email and a role are enough. The people of the team do not pay: the plan of the company covers them.',
          es: 'Bastan un correo y un rol. Las personas del equipo no pagan: las cubre el plan de la empresa.',
        },
        picture: {
          name: 'invite',
          ...WIDE,
          alt: {
            en: 'Form «Invite someone to Luna Bakery» with the email, the role and the list of accepted invitations',
            es: 'Formulario «Invitar a alguien a Panadería Luna» con el correo, el rol y la lista de invitaciones aceptadas',
          },
        },
        spots: [
          { at: [17, 5], text: { en: 'The seats of the plan: 4 of 10 used', es: 'Los asientos del plan: 4 de 10 usados' } },
          { at: [17, 26], text: { en: 'The email of the person', es: 'El correo de la persona' } },
          { at: [62.8, 26], text: { en: 'The role: what they can do', es: 'El rol: qué puede hacer' } },
          { at: [85.7, 45], text: { en: 'Send it', es: 'Enviarla' } },
        ],
      },
      {
        id: 'roles',
        side: 'company',
        who: { en: 'Company owner · Lucy Moore, Luna Bakery', es: 'Dueño de la empresa · Lucía Mora, Panadería Luna' },
        title: { en: 'Decide what each role can do', es: 'Decide qué puede hacer cada rol' },
        go: [
          { en: 'Company', es: 'Empresa' },
          { en: 'Roles', es: 'Roles' },
        ],
        see: {
          en: 'The roles go from top to bottom. Each person only sees and manages the ones below theirs.',
          es: 'Los roles van de arriba hacia abajo. Cada persona solo ve y maneja los que están debajo del suyo.',
        },
        picture: {
          name: 'roles',
          ...WIDE,
          alt: {
            en: 'Roles of Luna Bakery: Company owner, Administrator, Support and Member, with their permissions',
            es: 'Roles de Panadería Luna: Dueño de la empresa, Administrador, Soporte y Miembro, con sus permisos',
          },
        },
        spots: [
          { at: [17, 66], atEs: [17, 68.4], text: { en: 'A role this bakery made for itself', es: 'Un rol que esta panadería creó para ella' } },
          { at: [88, 34.4], text: { en: 'Create another role', es: 'Crear otro rol' } },
        ],
      },
    ],
  },
  {
    id: 'work',
    title: { en: 'Everyday work', es: 'El trabajo de cada día' },
    steps: [
      {
        id: 'patients',
        side: 'company',
        who: { en: 'Company owner · Andrea Solís, San Rafael Veterinary', es: 'Dueño de la empresa · Andrea Solís, Veterinaria San Rafael' },
        title: { en: 'Open the patients', es: 'Abre los pacientes' },
        go: [{ en: 'Patients, in the side menu', es: 'Pacientes, en el menú de la izquierda' }],
        see: {
          en: 'This is the part that is yours: here, a veterinary clinic. You say which data you keep and Tenshi makes the screen, on a computer and on a phone.',
          es: 'Esta parte es la tuya: aquí, una veterinaria. Tú dices qué datos guardas y Tenshi hace la pantalla, en computadora y en teléfono.',
        },
        picture: {
          name: 'patients',
          ...TALL,
          alt: {
            en: 'List of patients of the clinic with name, kind, sex, date of birth and client',
            es: 'Lista de pacientes de la clínica con nombre, tipo, sexo, nacimiento y cliente',
          },
        },
        phone: {
          name: 'patients-phone',
          ...PHONE,
          alt: { en: 'The same list of patients on a phone, as cards', es: 'La misma lista de pacientes en un teléfono, en tarjetas' },
        },
      },
      {
        id: 'new-visit',
        side: 'company',
        who: { en: 'Company owner · Andrea Solís, San Rafael Veterinary', es: 'Dueño de la empresa · Andrea Solís, Veterinaria San Rafael' },
        title: { en: 'Write down a visit', es: 'Anota una consulta' },
        go: [
          { en: 'Visits', es: 'Consultas' },
          { en: 'New visit', es: 'Nueva consulta' },
          { en: 'Create', es: 'Crear' },
        ],
        see: {
          en: 'The branch and the patient are picked by name. If something is missing, the form says which field.',
          es: 'La sede y el paciente se eligen por su nombre. Si falta algo, el formulario dice en qué campo.',
        },
        picture: {
          name: 'new-visit',
          ...TALL,
          alt: {
            en: 'Form of a new visit: weight check of Luna, 18.1 kg, with the treatment and the next visit',
            es: 'Formulario de una consulta nueva: control de peso de Luna, 18,1 kg, con el tratamiento y la próxima cita',
          },
        },
        spots: [
          { at: [19, 45.4], text: { en: 'The patient, picked from a list', es: 'El paciente, elegido de una lista' } },
          { at: [62.9, 85], text: { en: 'The next visit', es: 'La próxima cita' } },
          { at: [19, 92.4], text: { en: 'Save', es: 'Guardar' } },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: { en: 'The AI helps', es: 'La IA ayuda' },
    steps: [
      {
        id: 'chat',
        side: 'company',
        who: { en: 'Company owner · Lucy Moore, Luna Bakery', es: 'Dueño de la empresa · Lucía Mora, Panadería Luna' },
        title: { en: 'Ask the AI', es: 'Pregúntale a la IA' },
        go: [
          { en: 'Chat', es: 'Chat' },
          { en: 'Write the question', es: 'Escribir la pregunta' },
          { en: 'Send', es: 'Enviar' },
        ],
        see: {
          en: 'The AI answers with the files of the company, and says which file it read.',
          es: 'La IA responde con los archivos de la empresa, y dice qué archivo leyó.',
        },
        picture: {
          name: 'chat',
          ...WIDE,
          alt: {
            en: 'Chat: «How much is a sourdough loaf, and are you open on Sundays?», with the answer and its file',
            es: 'Chat: «¿Cuánto cuesta el pan de masa madre, y abren los domingos?», con la respuesta y su archivo',
          },
        },
        spots: [
          { at: [65.8, 32.2], text: { en: 'The question', es: 'La pregunta' } },
          { at: [34.8, 38.6], text: { en: 'The answer', es: 'La respuesta' } },
          { at: [48.8, 43.8], text: { en: 'The file it comes from', es: 'El archivo de donde sale' } },
          { at: [34.4, 48.8], text: { en: 'What it cost: 1 credit', es: 'Lo que costó: 1 crédito' } },
        ],
      },
      {
        id: 'credits',
        side: 'company',
        who: { en: 'Company owner · Lucy Moore, Luna Bakery', es: 'Dueño de la empresa · Lucía Mora, Panadería Luna' },
        title: { en: 'Check the credits', es: 'Revisa los créditos' },
        go: [{ en: 'Credits, in the side menu', es: 'Créditos, en el menú de la izquierda' }],
        see: {
          en: 'The AI is paid with credits, so nobody gets a surprise bill: with none left, it does what the company chose here.',
          es: 'La IA se paga con créditos, así nadie recibe un cobro sorpresa: si se acaban, pasa lo que la empresa eligió aquí.',
        },
        picture: {
          name: 'credits',
          ...WIDE,
          alt: {
            en: 'Screen «Credits» with the credits available, two packs to buy and what to do when they run out',
            es: 'Pantalla «Créditos» con los créditos disponibles, dos paquetes para comprar y qué hacer cuando se acaban',
          },
        },
        spots: [
          { at: [17, 27.6], text: { en: 'What is left', es: 'Los que quedan' } },
          { at: [57.7, 27.6], text: { en: 'Buy more', es: 'Comprar más' } },
          { at: [17, 67], text: { en: 'What happens when they run out', es: 'Qué pasa cuando se acaban' } },
        ],
      },
    ],
  },
  {
    id: 'agency',
    title: { en: 'An agency with its clients', es: 'Una agencia con sus clientes' },
    steps: [
      {
        id: 'clients',
        side: 'agency',
        who: { en: 'Agency owner · Andrew Lane, Horizon Agency', es: 'Dueño de la agencia · Andrés Lara, Agencia Horizonte' },
        title: { en: 'See all the clients', es: 'Mira a todos los clientes' },
        go: [
          { en: 'Company', es: 'Empresa' },
          { en: 'Clients', es: 'Clientes' },
        ],
        see: {
          en: 'Each client has its own space and never sees the others. The agency goes into any of them from the menu at the top.',
          es: 'Cada cliente tiene su propio espacio y nunca ve a los demás. La agencia entra a cualquiera desde el menú de arriba.',
        },
        picture: {
          name: 'agency',
          ...WIDE,
          alt: {
            en: 'Clients of Horizon Agency: North Café and Sun Clinic, both active and covered by the agency',
            es: 'Clientes de Agencia Horizonte: Café Norte y Clínica Sol, los dos activos y cubiertos por la agencia',
          },
        },
        spots: [
          { at: [70.6, 4], text: { en: 'Move to another company', es: 'Pasar a otra empresa' } },
          { at: [95.8, 52.2], text: { en: 'Add a client', es: 'Agregar un cliente' } },
          { at: [63.4, 76.2], text: { en: 'The agency pays for its clients', es: 'La agencia paga por sus clientes' } },
        ],
      },
    ],
  },
  {
    id: 'platform',
    title: { en: 'You see the whole business', es: 'Tú ves todo el negocio' },
    steps: [
      {
        id: 'companies',
        side: 'platform',
        who: { en: 'Super admin · the owner of the app', es: 'Super admin · quien es dueño de la app' },
        title: { en: 'Look at every company', es: 'Mira todas las empresas' },
        go: [
          { en: 'The platform', es: 'La plataforma' },
          { en: 'Companies', es: 'Empresas' },
        ],
        see: {
          en: 'Who owns each one, which plan it has and whether it is active. Only you see this list.',
          es: 'Quién es el dueño de cada una, qué plan tiene y si está activa. Esta lista solo la ves tú.',
        },
        picture: {
          name: 'companies',
          ...WIDE,
          alt: {
            en: 'List of the companies of the platform with owner, kind, plan, status and members',
            es: 'Lista de las empresas de la plataforma con dueño, tipo, plan, estado y miembros',
          },
        },
      },
      {
        id: 'metrics',
        side: 'platform',
        who: { en: 'Super admin · the owner of the app', es: 'Super admin · quien es dueño de la app' },
        title: { en: 'Follow the money', es: 'Sigue el dinero' },
        go: [
          { en: 'The platform', es: 'La plataforma' },
          { en: 'Business metrics', es: 'Métricas del negocio' },
        ],
        see: {
          en: 'What comes in each month, who is new, who left and why.',
          es: 'Cuánto entra cada mes, quién es nuevo, quién se fue y por qué.',
        },
        picture: {
          name: 'metrics',
          ...WIDE,
          alt: {
            en: 'Screen «Business metrics» with the income of the month and of the year, and the new customers',
            es: 'Pantalla «Métricas del negocio» con el ingreso del mes y del año, y los clientes nuevos',
          },
        },
      },
    ],
  },
];
