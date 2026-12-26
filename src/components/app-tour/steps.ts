import type { Text } from '@/lib/i18n';

/**
 * The page "See the app, step by step": one story, from the visitor who arrives to the person who runs the platform.
 * Every picture is a screen of Huellas, an app for veterinary clinics made with Tenshi: the same brand, prices and people
 * from the first to the last, in `public/app/<en|es>/<name>.webp`. Each step says who does it, where they click and what
 * they see.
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

const TALL = { width: 1600, height: 1000 };
const VISIT = { width: 1600, height: 1200 };
const PHONE = { width: 780, height: 1688 };

export const CHAPTERS: Chapter[] = [
  {
    id: 'visitor',
    title: { en: '1. A person arrives', es: '1. Llega una persona' },
    steps: [
      {
        id: 'landing',
        side: 'visitor',
        who: { en: 'Andrea Solís. She has no account yet', es: 'Andrea Solís. Todavía no tiene cuenta' },
        title: { en: 'Open the page of Huellas', es: 'Abre la página de Huellas' },
        go: [{ en: 'huellas.com, for example', es: 'huellas.com, por ejemplo' }],
        see: {
          en: 'Andrea runs a veterinary clinic and finds Huellas. She sees what it does and one clear button to start. On a phone, the same page.',
          es: 'Andrea tiene una veterinaria y encuentra Huellas. Ve para qué sirve y un botón claro para empezar. En el teléfono, la misma página.',
        },
        picture: {
          name: 'landing',
          ...TALL,
          alt: {
            en: 'Home page of Huellas, an app for veterinary clinics, with the button «Create your account»',
            es: 'Página de inicio de Huellas, una app para veterinarias, con el botón «Crea tu cuenta»',
          },
        },
        phone: { name: 'landing-phone', ...PHONE, alt: { en: 'The home page of Huellas on a phone', es: 'La página de inicio de Huellas en un teléfono' } },
        spots: [
          { at: [5.5, 75.3], text: { en: 'The button that starts everything', es: 'El botón con el que empieza todo' } },
        ],
      },
      {
        id: 'prices',
        side: 'visitor',
        who: { en: 'Andrea Solís. She has no account yet', es: 'Andrea Solís. Todavía no tiene cuenta' },
        title: { en: 'Compare the prices', es: 'Compara los precios' },
        go: [{ en: 'Prices', es: 'Precios' }],
        see: {
          en: 'Three plans, each with 14 free days and no card. You write the names, the prices and what each plan allows.',
          es: 'Tres planes, cada uno con 14 días gratis y sin tarjeta. Tú pones los nombres, los precios y lo que permite cada plan.',
        },
        picture: {
          name: 'prices',
          ...TALL,
          alt: {
            en: 'Page «Plans and prices»: Basic at 19 dollars, Clinic at 49 and Network at 99 per month',
            es: 'Página «Planes y precios»: Básico a 19 dólares, Clínica a 49 y Red a 99 al mes',
          },
        },
        spots: [
          { at: [37.6, 55.2], text: { en: 'What the company will pay each month', es: 'Lo que pagará la empresa cada mes' } },
          { at: [38.3, 91.5], text: { en: '14 free days, with no card', es: '14 días gratis, sin tarjeta' } },
        ],
      },
      {
        id: 'sign-up',
        side: 'visitor',
        who: { en: 'Andrea Solís. She has no account yet', es: 'Andrea Solís. Todavía no tiene cuenta' },
        title: { en: 'Create her own account', es: 'Crea su cuenta de persona' },
        go: [{ en: 'Create your account', es: 'Crea tu cuenta' }, { en: 'The link that arrives by email', es: 'El enlace que llega al correo' }],
        see: {
          en: 'The one who signs up is always a person, never a company: that is why it asks for a first and a last name. The company comes in the next step.',
          es: 'Quien se registra es siempre una persona, nunca una empresa: por eso pide nombre y apellido. La empresa viene en el paso siguiente.',
        },
        picture: {
          name: 'sign-up',
          ...TALL,
          alt: {
            en: 'Screen «Create your account» with the name, the email and the password of Andrea Solís',
            es: 'Pantalla «Crea tu cuenta» con el nombre, el correo y la contraseña de Andrea Solís',
          },
        },
        spots: [
          { at: [61.3, 27], atEs: [61.3, 29.2], text: { en: 'Her first and last name: the account is of a person', es: 'Su nombre y su apellido: la cuenta es de una persona' } },
          { at: [61.3, 37.4], atEs: [61.3, 39.7], text: { en: 'Here arrives the link that confirms the account', es: 'Aquí llega el enlace que confirma la cuenta' } },
          { at: [61.3, 89.2], atEs: [61.3, 91.5], text: { en: 'Create the account', es: 'Crear la cuenta' } },
        ],
      },
    ],
  },
  {
    id: 'company',
    title: { en: '2. Her company is born', es: '2. Nace su empresa' },
    steps: [
      {
        id: 'company',
        side: 'company',
        who: { en: 'Andrea Solís, already with an account', es: 'Andrea Solís, ya con cuenta' },
        title: { en: 'Create the company', es: 'Crea la empresa' },
        go: [{ en: 'First time she signs in', es: 'La primera vez que entra' }, { en: 'Name of the company', es: 'Nombre de la empresa' }],
        see: {
          en: 'The company did not exist: Andrea creates it here, with just a name. Somebody who was invited skips this step and enters the company that invited them.',
          es: 'La empresa no existía: Andrea la crea aquí, solo con el nombre. A quien llega con una invitación no le sale este paso: entra directo a la empresa que lo invitó.',
        },
        picture: {
          name: 'company',
          ...TALL,
          alt: {
            en: 'Screen «Create your company» with the name San Rafael Veterinary',
            es: 'Pantalla «Crea tu empresa» con el nombre Veterinaria San Rafael',
          },
        },
        spots: [
          { at: [61, 52.3], text: { en: 'The name of the clinic: this is the company', es: 'El nombre de la veterinaria: esta es la empresa' } },
          { at: [61, 59.5], text: { en: 'With this, Andrea is its owner', es: 'Con esto, Andrea queda como dueña' } },
        ],
      },
      {
        id: 'first-day',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Enter as its owner', es: 'Entra como dueña' },
        go: [{ en: 'Home', es: 'Inicio' }],
        see: {
          en: 'From now on there are two different things: Andrea, a person, and San Rafael Veterinary, a company. The company keeps the plan, the team and the data. Andrea manages it.',
          es: 'Desde aquí hay dos cosas distintas: Andrea, que es una persona, y Veterinaria San Rafael, que es una empresa. La empresa guarda el plan, el equipo y los datos. Andrea la maneja.',
        },
        picture: {
          name: 'first-day',
          ...TALL,
          alt: {
            en: 'Home of San Rafael Veterinary on its first day: «Hello, Andrea Solís», as Company owner',
            es: 'Inicio de Veterinaria San Rafael en su primer día: «Hola, Andrea Solís», como Dueño de la empresa',
          },
        },
        spots: [
          { at: [69.2, 3.8], atEs: [69, 3.8], text: { en: 'The company where she is', es: 'La empresa en la que está' } },
          { at: [17.7, 17.3], text: { en: 'Andrea, as Company owner', es: 'Andrea, como Dueño de la empresa' } },
          { at: [86, 25.8], atEs: [84.4, 25.8], text: { en: 'What comes next: the team', es: 'Lo que sigue: el equipo' } },
        ],
      },
    ],
  },
  {
    id: 'plan',
    title: { en: '3. The company pays, not the person', es: '3. Paga la empresa, no la persona' },
    steps: [
      {
        id: 'choose-plan',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Choose the plan of the company', es: 'Elige el plan de la empresa' },
        go: [{ en: 'Subscription', es: 'Suscripción' }, { en: 'Change plan', es: 'Cambiar de plan' }],
        see: {
          en: 'The same three plans and prices of the public page. San Rafael starts the free trial of Clinic: 3 branches and 10 people.',
          es: 'Los mismos tres planes y precios de la página pública. San Rafael empieza la prueba gratis de Clínica: 3 sedes y 10 personas.',
        },
        picture: {
          name: 'choose-plan',
          ...TALL,
          alt: {
            en: 'Screen «Choose a plan» with Basic, Clinic and Network and the button to start the free trial',
            es: 'Pantalla «Elegir un plan» con Básico, Clínica y Red y el botón para empezar la prueba gratis',
          },
        },
        spots: [
          { at: [69.3, 3.8], atEs: [69.1, 3.8], text: { en: 'The plan is for this company', es: 'El plan es para esta empresa' } },
          { at: [46.8, 93.3], text: { en: 'Start the free trial', es: 'Empezar la prueba gratis' } },
        ],
      },
      {
        id: 'subscription',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'See who is charged', es: 'Mira a quién se le cobra' },
        go: [{ en: 'Subscription', es: 'Suscripción' }],
        see: {
          en: 'The plan belongs to San Rafael Veterinary: one single charge of 49 dollars a month for the whole company. Its owner takes care of paying it. If Andrea hands the company over, the plan stays with the company.',
          es: 'El plan es de Veterinaria San Rafael: un solo cobro de 49 dólares al mes por toda la empresa. Su dueña se encarga de pagarlo. Si Andrea le pasa la empresa a otra persona, el plan se queda con la empresa.',
        },
        picture: {
          name: 'subscription',
          ...TALL,
          alt: {
            en: 'Screen «Subscription» of San Rafael Veterinary: plan Clinic, 49 dollars per month, in its free trial',
            es: 'Pantalla «Suscripción» de Veterinaria San Rafael: plan Clínica, 49 dólares al mes, en prueba gratis',
          },
        },
        spots: [
          { at: [67.3, 3.8], text: { en: 'The company: the plan belongs to it', es: 'La empresa: el plan es suyo' } },
          { at: [18.9, 54.1], text: { en: 'One single price for the whole company', es: 'Un solo precio por toda la empresa' } },
          { at: [18.9, 69.4], text: { en: 'When it is charged', es: 'Cuándo se cobra' } },
          { at: [65.8, 33.9], atEs: [75, 33.9], text: { en: 'Choose how to pay', es: 'Elegir cómo pagar' } },
        ],
      },
      {
        id: 'pay',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Pay', es: 'Paga' },
        go: [{ en: 'Choose how to pay', es: 'Elegir cómo pagar' }, { en: 'Pay $49 now', es: 'Pagar 49 US$ ahora' }],
        see: {
          en: 'Before the trial ends, Andrea pays for the company. Here the payment is a test and charges nothing, so you can practice. In your app you connect Stripe, PayPal or another one.',
          es: 'Antes de que termine la prueba, Andrea paga por la empresa. Aquí el pago es de prueba y no cobra nada, así puedes practicar. En tu app conectas Stripe, PayPal u otro.',
        },
        picture: {
          name: 'pay',
          ...TALL,
          alt: {
            en: 'Screen «Checkout» with the order of the plan Clinic, 49 dollars, and the button to pay',
            es: 'Pantalla «Pagar» con el pedido del plan Clínica, 49 dólares, y el botón para pagar',
          },
        },
        spots: [
          { at: [18.9, 27.1], text: { en: 'What is bought and the total', es: 'Qué se compra y el total' } },
          { at: [53.1, 25.8], text: { en: 'How to pay', es: 'Cómo se paga' } },
          { at: [53.8, 49.8], text: { en: 'A coupon, if there is one', es: 'Un cupón, si hay' } },
          { at: [53.6, 56.5], text: { en: 'The button to pay', es: 'El botón para pagar' } },
        ],
      },
    ],
  },
  {
    id: 'team',
    title: { en: '4. The team comes in', es: '4. Entra el equipo' },
    steps: [
      {
        id: 'invite',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Invite a person', es: 'Invita a una persona' },
        go: [{ en: 'Company', es: 'Empresa' }, { en: 'Invite', es: 'Invitar' }],
        see: {
          en: 'An email and a role are enough. The team creates no company and pays nothing: the plan of San Rafael covers them.',
          es: 'Bastan un correo y un rol. El equipo no crea ninguna empresa ni paga nada: lo cubre el plan de San Rafael.',
        },
        picture: {
          name: 'invite',
          ...TALL,
          alt: {
            en: 'Form «Invite someone to San Rafael Veterinary» with the email, the role and the seats of the plan',
            es: 'Formulario «Invitar a alguien a Veterinaria San Rafael» con el correo, el rol y los asientos del plan',
          },
        },
        spots: [
          { at: [18.8, 34], text: { en: 'The seats of the plan: 4 of 10 used', es: 'Los asientos del plan: 4 de 10 usados' } },
          { at: [19.4, 54.2], text: { en: 'The email of the person', es: 'El correo de la persona' } },
          { at: [64.6, 54.2], text: { en: 'The role: what they can do', es: 'El rol: qué puede hacer' } },
          { at: [86, 72.3], atEs: [85.2, 72.3], text: { en: 'Send it', es: 'Enviarla' } },
        ],
      },
      {
        id: 'roles',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Decide what each role can do', es: 'Decide qué puede hacer cada rol' },
        go: [{ en: 'Company', es: 'Empresa' }, { en: 'Roles', es: 'Roles' }],
        see: {
          en: 'San Rafael made two roles of its own: Medicine and Front desk. Each person only sees and manages the roles below theirs.',
          es: 'San Rafael creó dos roles propios: Medicina y Recepción. Cada persona solo ve y maneja los roles que están debajo del suyo.',
        },
        picture: {
          name: 'roles',
          ...TALL,
          alt: {
            en: 'Roles of San Rafael Veterinary: Company owner, Administrator, Medicine, Front desk and Member',
            es: 'Roles de Veterinaria San Rafael: Dueño de la empresa, Administrador, Medicina, Recepción y Miembro',
          },
        },
        spots: [
          { at: [18.6, 66.2], text: { en: 'Two roles that San Rafael made for itself', es: 'Dos roles que San Rafael creó para ella' } },
          { at: [88.6, 33], atEs: [88.2, 33], text: { en: 'Create another role', es: 'Crear otro rol' } },
        ],
      },
    ],
  },
  {
    id: 'work',
    title: { en: '5. Everyday work', es: '5. El trabajo de cada día' },
    steps: [
      {
        id: 'patients',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Open the patients', es: 'Abre los pacientes' },
        go: [{ en: 'Patients, in the side menu', es: 'Pacientes, en el menú de la izquierda' }],
        see: {
          en: 'This is the part that is yours. In Huellas it is patients and visits; in your app, whatever you sell. You say which data you keep and Tenshi makes the screen, on a computer and on a phone.',
          es: 'Esta parte es la tuya. En Huellas son pacientes y consultas; en tu app, lo que tú vendas. Tú dices qué datos guardas y Tenshi hace la pantalla, en computadora y en teléfono.',
        },
        picture: {
          name: 'patients',
          ...TALL,
          alt: {
            en: 'List of patients of the clinic with name, kind, sex, date of birth and client',
            es: 'Lista de pacientes de la clínica con nombre, tipo, sexo, nacimiento y cliente',
          },
        },
        phone: { name: 'patients-phone', ...PHONE, alt: { en: 'The same list of patients on a phone, as cards', es: 'La misma lista de pacientes en un teléfono, en tarjetas' } },
        spots: [
          { at: [87.2, 26], atEs: [85.3, 26], text: { en: 'Add a patient', es: 'Agregar un paciente' } },
          { at: [18.2, 27.1], text: { en: 'Search by name', es: 'Buscar por nombre' } },
        ],
      },
      {
        id: 'new-visit',
        side: 'company',
        who: { en: 'Camila Rojas, role Medicine in San Rafael Veterinary', es: 'Camila Rojas, rol Medicina en Veterinaria San Rafael' },
        title: { en: 'Write down a visit', es: 'Anota una consulta' },
        go: [{ en: 'Visits', es: 'Consultas' }, { en: 'New visit', es: 'Nueva consulta' }, { en: 'Create', es: 'Crear' }],
        see: {
          en: 'Camila entered with an invitation and sees only what her role allows. The branch and the patient are picked by name.',
          es: 'Camila entró con una invitación y ve solo lo que su rol le permite. La sede y el paciente se eligen por su nombre.',
        },
        picture: {
          name: 'new-visit',
          ...VISIT,
          alt: {
            en: 'Form of a new visit: weight check of Luna, 18.1 kg, with the treatment and the next visit',
            es: 'Formulario de una consulta nueva: control de peso de Luna, 18,1 kg, con el tratamiento y la próxima cita',
          },
        },
        spots: [
          { at: [19.8, 56], text: { en: 'The patient, picked from a list', es: 'El paciente, elegido de una lista' } },
          { at: [19.8, 88.6], text: { en: 'The next visit', es: 'La próxima cita' } },
          { at: [19.8, 94.6], text: { en: 'Save', es: 'Guardar' } },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: { en: '6. The AI helps', es: '6. La IA ayuda' },
    steps: [
      {
        id: 'chat',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Ask the AI', es: 'Pregúntale a la IA' },
        go: [{ en: 'Chat', es: 'Chat' }, { en: 'Write the question', es: 'Escribe la pregunta' }, { en: 'Send', es: 'Enviar' }],
        see: {
          en: 'The AI answers with the files of San Rafael and says which file it used. Another clinic never sees them.',
          es: 'La IA responde con los archivos de San Rafael y dice cuál usó. Otra clínica nunca los ve.',
        },
        picture: {
          name: 'chat',
          ...TALL,
          alt: {
            en: 'Chat of San Rafael Veterinary: the price of the rabies vaccine and the hours on Sunday, with its source',
            es: 'Chat de Veterinaria San Rafael: el precio de la vacuna de rabia y el horario del domingo, con su fuente',
          },
        },
        spots: [
          { at: [38.9, 43.2], text: { en: 'The file where it read the answer', es: 'El archivo donde leyó la respuesta' } },
          { at: [38.4, 83.4], text: { en: 'What it can read: the files of the clinic', es: 'Lo que puede leer: los archivos de la clínica' } },
          { at: [83.8, 95.2], text: { en: 'The credits that are left', es: 'Los créditos que quedan' } },
        ],
      },
      {
        id: 'credits',
        side: 'company',
        who: { en: 'Andrea Solís, owner of San Rafael Veterinary', es: 'Andrea Solís, dueña de Veterinaria San Rafael' },
        title: { en: 'Check the credits', es: 'Revisa los créditos' },
        go: [{ en: 'Credits, in the side menu', es: 'Créditos, en el menú de la izquierda' }],
        see: {
          en: 'The plan brings 1,000 credits of AI for the whole company. When they run out, what happens is what the company chose here, with no surprise bill.',
          es: 'El plan trae 1000 créditos de IA para toda la empresa. Si se acaban, pasa lo que la empresa eligió aquí, sin cobros sorpresa.',
        },
        picture: {
          name: 'credits',
          ...TALL,
          alt: {
            en: 'Screen «Credits» with the credits left, two packs to buy and what to do when they run out',
            es: 'Pantalla «Créditos» con los créditos que quedan, dos paquetes para comprar y qué hacer cuando se acaban',
          },
        },
        spots: [
          { at: [18.8, 27.1], text: { en: 'What is left for the whole company', es: 'Lo que queda para toda la empresa' } },
          { at: [59, 27.1], text: { en: 'Buy more, whenever they want', es: 'Comprar más, cuando quieran' } },
          { at: [18.8, 67], text: { en: 'What happens when they run out', es: 'Qué pasa cuando se acaban' } },
        ],
      },
    ],
  },
  {
    id: 'agency',
    title: { en: '7. Somebody with several companies', es: '7. Alguien con varias empresas' },
    steps: [
      {
        id: 'clients',
        side: 'agency',
        who: { en: 'Elena Campos, owner of Pet Group', es: 'Elena Campos, dueña de Grupo Mascotas' },
        title: { en: 'Look after several clinics', es: 'Atiende varias clínicas' },
        go: [{ en: 'Company', es: 'Empresa' }, { en: 'Clients', es: 'Clientes' }],
        see: {
          en: 'This part is optional. Pet Group runs two clinics from one place and pays for both with the plan Network. Each clinic has its own space and never sees the other.',
          es: 'Esta parte es opcional. Grupo Mascotas maneja dos clínicas desde un solo lugar y paga por las dos con el plan Red. Cada clínica tiene su propio espacio y nunca ve a la otra.',
        },
        picture: {
          name: 'agency',
          ...TALL,
          alt: {
            en: 'Clients of Pet Group: two clinics, both active and covered by the group',
            es: 'Clientes de Grupo Mascotas: dos clínicas, las dos activas y cubiertas por el grupo',
          },
        },
        spots: [
          { at: [87.8, 54.4], atEs: [86.3, 56.6], text: { en: 'Add another clinic', es: 'Agregar otra clínica' } },
          { at: [70.6, 73], atEs: [65.6, 75.2], text: { en: 'The group pays for this clinic', es: 'El grupo paga por esta clínica' } },
        ],
      },
    ],
  },
  {
    id: 'platform',
    title: { en: '8. You see the whole business', es: '8. Tú ves todo el negocio' },
    steps: [
      {
        id: 'companies',
        side: 'platform',
        who: { en: 'You, the owner of Huellas (super admin)', es: 'Tú, dueño de Huellas (super admin)' },
        title: { en: 'Look at every company', es: 'Mira todas las empresas' },
        go: [{ en: 'The platform', es: 'La plataforma' }, { en: 'Companies', es: 'Empresas' }],
        see: {
          en: 'Your customers: each company with its owner and its plan. Only you see this list.',
          es: 'Tus clientes: cada empresa con su dueño y su plan. Esta lista solo la ves tú.',
        },
        picture: {
          name: 'companies',
          ...TALL,
          alt: {
            en: 'List of the companies that use Huellas with owner, kind, plan, status and members',
            es: 'Lista de las empresas que usan Huellas con dueño, tipo, plan, estado y miembros',
          },
        },
        spots: [
          { at: [18.5, 53.7], atEs: [18.5, 46.9], text: { en: 'San Rafael, and Andrea as its owner', es: 'San Rafael, y Andrea como su dueña' } },
          { at: [64.4, 40.1], text: { en: 'The plan of each company', es: 'El plan de cada empresa' } },
        ],
      },
      {
        id: 'metrics',
        side: 'platform',
        who: { en: 'You, the owner of Huellas (super admin)', es: 'Tú, dueño de Huellas (super admin)' },
        title: { en: 'Follow the money', es: 'Sigue el dinero' },
        go: [{ en: 'The platform', es: 'La plataforma' }, { en: 'Business metrics', es: 'Métricas del negocio' }],
        see: {
          en: 'What the companies pay you each month, who is new, who left and why.',
          es: 'Cuánto te pagan las empresas cada mes, quién es nuevo, quién se fue y por qué.',
        },
        picture: {
          name: 'metrics',
          ...TALL,
          alt: {
            en: 'Screen «Business metrics» of Huellas with the income of the month and of the year, and the new customers',
            es: 'Pantalla «Métricas del negocio» de Huellas con el ingreso del mes y del año, y los clientes nuevos',
          },
        },
        spots: [
          { at: [18.9, 52.2], text: { en: 'What comes in each month', es: 'Lo que entra cada mes' } },
          { at: [78.5, 52.2], text: { en: 'Companies that are still in the free trial', es: 'Empresas que siguen en la prueba gratis' } },
        ],
      },
    ],
  },
];
