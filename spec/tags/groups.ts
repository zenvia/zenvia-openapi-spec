import { TagGroupObject } from 'openapi3-ts';

const groups: TagGroupObject[] = [
  {
    name: 'Messaging',
    tags: [
      'Content types',
      'SMS',
      'WhatsApp',
      'Instagram',
      'Facebook',
      'RCS',
      'Telegram',
      'Google Business Messages',
      'Voice',
      'E-Mail',
      'Message Batches',
      'Two Factor Authentication',
    ],
  },
  {
    name: 'Webhooks',
    tags: ['Webhooks'],
  },
  {
    name: 'Templates',
    tags: ['Templates'],
  },
  {
    name: 'File Storage',
    tags: ['Files'],
  },
  {
    name: 'Flow',
    tags: ['Flow Batches'],
  },
  {
    name: 'Chatbot',
    tags: ['Chatbot Outbound'],
  },
  {
    name: 'Contacts',
    tags: [
      'Contacts',
      'Contact Lists',
      'Contact Custom Data Fields',
      'Contact Batches',
    ],
  },
  {
    name: 'Product Catalog',
    tags: ['Products'],
  },
  {
    name: 'Orders',
    tags: ['Order Batches'],
  },
  {
    name: 'Invoices',
    tags: ['Invoice Batches'],
  },
  {
    name: 'Product Batches',
    tags: ['Product Batches'],
  },
  {
    name: 'Reports',
    tags: ['Message Report', 'Flow Report'],
  },
  {
    name: 'Marketing Automations',
    tags: ['Marketing Automations'],
  },
  {
    name: 'Journeys',
    tags: ['Journey Launches'],
  },
  {
    name: 'Support Service',
    tags: [
      'Tickets',
      'Ticket Actions',
      'Ticket Tags',
    ],
  },
  {
    name: 'Status',
    tags: ['Status Groups'],
  },
  {
    name: 'Conversations',
    tags: ['Conversations', 'Groups'],
  },
];

export default groups;
