import type { ImageMetadata } from 'astro';
import pos from '../assets/film/pos.webp';
import ordering from '../assets/film/ordering.webp';
import loyalty from '../assets/film/loyalty.webp';
import kitchen from '../assets/film/kitchen.webp';
import city from '../assets/film/city.webp';

export interface Solution {
  id: string;
  title: string;
  /** One line for the homepage index. */
  outcome: string;
  situation: string;
  work: string[];
  result: string;
  image?: { src: ImageMetadata; alt: string };
}

export const solutions: Solution[] = [
  {
    id: 'pos',
    title: 'POS integration and consulting',
    outcome: 'Get more from the POS you already have before you consider replacing it.',
    situation:
      'The POS does its own job well, but something the business needs sits just outside it. Replacing the platform looks like the only answer, and usually is not.',
    work: [
      'Platform assessment and solution architecture',
      'Implementation planning and workflow optimization',
      'Connections between the POS and the systems around it',
    ],
    result: 'A clear view of what your POS can do natively, what can be added, and what is worth adding.',
    image: { src: pos, alt: 'Miniature restaurant counter with a POS terminal and order tablets' },
  },
  {
    id: 'ordering',
    title: 'Ordering and delivery integration',
    outcome: 'Bring web, app, kiosk and delivery orders into one flow.',
    situation:
      'Each new channel arrives with its own tablet, its own menu and its own order format. Staff become the integration.',
    work: [
      'Order flow between digital channels, delivery platforms and the POS',
      'Reusable menu structures, modifiers and channel-specific pricing rules',
      'Controlled menu changes that do not disturb other channels',
    ],
    result: 'New channels add orders without adding another screen to watch.',
    image: { src: ordering, alt: 'Phone, menu board and kiosk in the miniature world, each showing the same menu' },
  },
  {
    id: 'loyalty',
    title: 'Loyalty and CRM connectivity',
    outcome: 'Let staff recognize and reward a guest while the guest is still there.',
    situation:
      'The loyalty program knows the guest and the POS knows the order. Neither knows both, so the moment to use it passes.',
    work: [
      'Guest identification and rewards inside supported POS workflows',
      'Customer context shared through approved APIs and extensions',
      'Order data passed to CRM and marketing systems',
    ],
    result: 'Loyalty that works at the point of service, not only in an app.',
    image: { src: loyalty, alt: 'Staff member handing a gift to a guest in front of a loyalty board' },
  },
  {
    id: 'workflows',
    title: 'Kitchen and order workflows',
    outcome: 'Keep kitchen, counter and guest working from the same order status.',
    situation:
      'An order changes state in the kitchen and nobody else finds out. Guests ask staff, and staff ask the kitchen.',
    work: [
      'Order events connected across POS, kitchen, kiosk and guest-facing screens',
      'Preparation updates and guest notifications',
      'Event-driven automation for the steps people repeat by hand',
    ],
    result: 'Fewer questions across the pass, and a clearer wait for the guest.',
    image: { src: kitchen, alt: 'Miniature kitchen on a round plate, with an order screen above the pass' },
  },
  {
    id: 'enterprise',
    title: 'Enterprise connectivity',
    outcome: 'Connect restaurant data to payments, inventory, ERP and reporting.',
    situation:
      'Head office runs on exports. Numbers arrive late, in different shapes, and get reconciled in spreadsheets.',
    work: [
      'POS data connected with inventory, ERP and data platforms',
      'Payment-flow investigation and clearer reconciliation',
      'Reporting feeds with agreed definitions and ownership',
    ],
    result: 'Restaurant and head office looking at the same figures.',
    image: { src: city, alt: 'Miniature city on a round plate, its streets lit by one connected blue line' },
  },
  {
    id: 'extensions',
    title: 'Custom POS extensions',
    outcome: 'Add the feature your POS does not have, inside the workflow staff already know.',
    situation:
      'The answer from the platform is “not supported”. That often describes the standard product, not what its APIs and extension framework allow.',
    work: [
      'Tailored workflows and business rules inside the POS',
      'Extensions built on supported frameworks, APIs and webhooks',
      'Documentation and maintainable, configurable code',
    ],
    result: 'The capability you need, without moving to a new platform to get it.',
  },
  {
    id: 'support',
    title: 'Support, monitoring and rollouts',
    outcome: 'Find faults sooner, fix the cause, and launch new sites with fewer surprises.',
    situation:
      'When several systems share a problem, each vendor can show it is not theirs. The issue moves between teams instead of toward a fix.',
    work: [
      'Tracing across POS, APIs and partner systems to a documented root cause',
      'Error visibility, logging and alerting',
      'Test planning, release coordination and multi-location rollout support',
    ],
    result: 'One team following the problem end to end.',
  },
];

export const process = [
  { title: 'Discover', text: 'Understand the operation, the gap and the constraints around it.' },
  { title: 'Design', text: 'Check native features, APIs, webhooks and extension options, then choose the safest practical route.' },
  { title: 'Build and connect', text: 'Develop the integration or extension, with clear ownership of every piece of data.' },
  { title: 'Test and launch', text: 'Validate whole workflows, not just endpoints, and release in controlled steps.' },
  { title: 'Support and scale', text: 'Monitor, improve and prepare the same solution for the next location.' },
];
