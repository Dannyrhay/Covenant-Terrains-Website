import kevinPortrait from '../assets/images/CEO2.jpeg';
import ursulaPortrait from '../assets/images/projectMan.jpeg';
import stanleyPortrait from '../assets/images/team/stanley.webp';
import elijahPortrait from '../assets/images/team/elijah.webp';
import danielPortrait from '../assets/images/team/daniel.webp';
import kellyPortrait from '../assets/images/team/kelly.webp';
import elizabethPortrait from '../assets/images/team/elizabeth.webp';
// 240px thumbnails for the team list; the full photo only loads in the portrait dialog.
import kevinThumb from '../assets/images/team/thumbs/kevin.webp';
import ursulaThumb from '../assets/images/team/thumbs/ursula.webp';
import stanleyThumb from '../assets/images/team/thumbs/stanley.webp';
import elijahThumb from '../assets/images/team/thumbs/elijah.webp';
import danielThumb from '../assets/images/team/thumbs/daniel.webp';
import kellyThumb from '../assets/images/team/thumbs/kelly.webp';
import elizabethThumb from '../assets/images/team/thumbs/elizabeth.webp';

export const ranges = [
  { id: 'affordable', name: 'Affordable homes', description: 'Warm terracotta frames define the paired balconies and give the street a continuous rhythm.', views: [['affordable-front','Front elevation'], ['affordable-street','Street view']] },
  { id: 'midrange', name: 'Midrange homes', description: 'Charcoal frames, timber accents and glass balconies give these two-storey homes a quieter profile.', views: [['midrange-corner','Corner perspective'], ['midrange-front','Front elevation'], ['midrange-street','Neighbourhood view']] },
  { id: 'luxury', name: 'Luxury homes', description: 'Broad terraces and layered white façades open onto the street. The evening study shows how the lighting traces each level.', views: [['luxury-day','Daylight exterior'], ['luxury-night','Evening exterior']] }
];

export const blockPlan = ['block-plan', 'Aerial block plan'];
export const mediaUrl = (id, suffix) => import.meta.env.BASE_URL + 'development/' + id + suffix;

export const team = [
  { name: 'Kevin David Arko Asante', role: 'CEO', group: 'Leadership', photo: kevinPortrait, thumb: kevinThumb },
  { name: 'Stanley Obeng Twene', role: 'COO', group: 'Leadership', photo: stanleyPortrait, thumb: stanleyThumb },
  { name: 'Elijah Opoku', role: 'CFO', group: 'Leadership', photo: elijahPortrait, thumb: elijahThumb },
  { name: 'Samuel Kola', role: 'Senior Project Manager', group: 'Project delivery' },
  { name: 'Ursula Konings', role: 'Junior Project Manager', group: 'Project delivery', photo: ursulaPortrait, thumb: ursulaThumb },
  { name: 'Daniel Oppong-Boah', role: 'Procurement Officer', group: 'Project delivery', photo: danielPortrait, thumb: danielThumb },
  { name: 'Elizabeth Lartey-Mensah', role: 'Head of Marketing and Research', group: 'Marketing and administration', photo: elizabethPortrait, thumb: elizabethThumb },
  { name: 'Kelly Bubuney', role: 'Secretary', group: 'Marketing and administration', photo: kellyPortrait, thumb: kellyThumb },
];
