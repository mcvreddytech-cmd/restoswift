import type { ImageMetadata } from 'astro';
import pos from '../assets/plates/pos.webp';
import delivery from '../assets/plates/delivery.webp';
import loyalty from '../assets/plates/loyalty.webp';
import crm from '../assets/plates/crm.webp';
import restaurant from '../assets/plates/restaurant.webp';
import kitchen from '../assets/plates/kitchen.webp';
import ordering from '../assets/plates/ordering.webp';
import locations from '../assets/plates/locations.webp';
import enterprise from '../assets/plates/enterprise.webp';
import posScene from '../assets/film/pos.webp';
import deliveryScene from '../assets/film/delivery.webp';
import loyaltyScene from '../assets/film/loyalty.webp';
import crmScene from '../assets/film/crm.webp';
import restaurantScene from '../assets/film/restaurant.webp';
import kitchenScene from '../assets/film/kitchen.webp';
import orderingScene from '../assets/film/ordering.webp';
import locationsScene from '../assets/film/district.webp';
import enterpriseScene from '../assets/film/city.webp';

export interface System {
  id: string;
  name: string;
  /** Plate centre and radius, in the coordinate space of the film's overhead shot. */
  x: number;
  y: number;
  r: number;
  /** Where the label sits relative to the plate. */
  side: 'left' | 'right' | 'top';
  /** How far the plate drifts when the systems are separate. */
  drift: [number, number];
  plate: ImageMetadata;
  scene: ImageMetadata;
  alone: string;
  connected: string;
}

/** Ordered along the line, from one end to the other. */
export const systems: System[] = [
  {
    id: 'pos', name: 'Point of sale', x: 1180, y: 291, r: 73, side: 'right', drift: [34, 14],
    plate: pos, scene: posScene,
    alone: 'Takes the order at the counter. Orders from every other channel arrive on a different screen, and someone types them in.',
    connected: 'Orders from other channels reach the POS as orders, with the right items, modifiers and prices.',
  },
  {
    id: 'delivery', name: 'Delivery', x: 1051, y: 126, r: 72, side: 'top', drift: [22, -22],
    plate: delivery, scene: deliveryScene,
    alone: 'Each platform brings its own tablet, its own menu and its own version of the order.',
    connected: 'Delivery orders join the same flow as every other order, and status travels back to the platform.',
  },
  {
    id: 'loyalty', name: 'Loyalty', x: 836, y: 142, r: 72, side: 'top', drift: [-18, -26],
    plate: loyalty, scene: loyaltyScene,
    alone: 'Points and rewards live in an app the person at the till cannot see.',
    connected: 'Staff can identify a guest and apply their rewards inside the POS, while the guest is still there.',
  },
  {
    id: 'crm', name: 'CRM', x: 739, y: 326, r: 74, side: 'left', drift: [-36, 6],
    plate: crm, scene: crmScene,
    alone: 'Knows who the guests are, but not what they ordered today.',
    connected: 'Guest records draw on real orders, so marketing and service work from the same history.',
  },
  {
    id: 'restaurant', name: 'Your restaurant', x: 960, y: 522, r: 133, side: 'left', drift: [0, 0],
    plate: restaurant, scene: restaurantScene,
    alone: 'Good people, working around the gaps between systems that were never introduced to each other.',
    connected: 'The same people, with one operation behind them and more time for the guests in front of them.',
  },
  {
    id: 'kitchen', name: 'Kitchen', x: 1193, y: 725, r: 78, side: 'right', drift: [34, -6],
    plate: kitchen, scene: kitchenScene,
    alone: 'Sees the dine-in tickets. Hears about the rest.',
    connected: 'Orders are routed to the kitchen whichever channel they came from, and preparation status flows back out.',
  },
  {
    id: 'ordering', name: 'Online ordering', x: 1097, y: 939, r: 80, side: 'right', drift: [28, 24],
    plate: ordering, scene: orderingScene,
    alone: 'Runs on a copy of the menu that has to be updated separately, every time.',
    connected: 'Web, app and kiosk draw on governed menu and pricing data, so a change is made once and checked once.',
  },
  {
    id: 'locations', name: 'Locations', x: 859, y: 960, r: 80, side: 'left', drift: [-14, 30],
    plate: locations, scene: locationsScene,
    alone: 'Every site is set up slightly differently, and every rollout starts from zero.',
    connected: 'Each new site starts from a configuration that has already been tested somewhere else.',
  },
  {
    id: 'enterprise', name: 'Enterprise systems', x: 726, y: 765, r: 78, side: 'left', drift: [-36, 0],
    plate: enterprise, scene: enterpriseScene,
    alone: 'Finance, inventory and reporting wait for exports, then reconcile them by hand.',
    connected: 'Sales, payment and stock data reach ERP and reporting systems in a form they can use.',
  },
];
