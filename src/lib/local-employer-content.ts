import { LOCAL_BRIEFS } from '@/data/locations/local-briefs';
import type { LocationData } from './locations';
import { SECTORS, type Sector } from './sectors';
import type { Faq } from './schema';

const sectorAliases: Partial<Record<string, string>> = {
  'commercial': 'commercial-office',
  'industrial': 'engineering',
  'manufacturing': 'engineering',
  'warehouse': 'logistics',
  'warehouse & logistics': 'logistics',
  'it': 'it-technology',
  'it & tech': 'it-technology',
  'it & technology': 'it-technology',
  'renewable energy': 'renewables',
};

function locallyRelevantSectors(loc: LocationData): Sector[] {
  const available = SECTORS.filter((sector) => loc.country !== 'scotland' || sector.slug !== 'logistics');
  const ranked = (loc.prioritySectors ?? loc.localSectors ?? []).map((label) => {
    const normalized = label.toLowerCase();
    return available.find((sector) =>
      sector.slug === (sectorAliases[normalized] ?? normalized) || sector.name.toLowerCase() === normalized
    );
  });

  const selected = [...new Set(ranked.filter((sector): sector is Sector => Boolean(sector)))];
  return selected.length
    ? selected.slice(0, 3)
    : available.filter(({ slug }) => ['construction', 'engineering', 'facilities-management'].includes(slug));
}

export function localEmployerContent(loc: LocationData) {
  const sectors = locallyRelevantSectors(loc);
  const [firstSite, secondSite] = loc.employmentSites ?? [];
  const [transport] = loc.transport ?? [];
  const [district, nextDistrict] = loc.districts ?? [];
  const editedBrief = LOCAL_BRIEFS[`${loc.country}/${loc.slug}`];

  const intro = editedBrief ?? (firstSite && transport
    ? `If your ${loc.name} assignment is around ${firstSite}${secondSite ? ` or ${secondSite}` : ''}, send us the worksite postcode and shift times. If staff are travelling via ${transport}, tell us where they report for induction.`
    : `When hiring in ${loc.name}, share the worksite postcode, shift dates and the qualifications needed for the assignment.`);

  const focus = sectors.slice(0, 2).map((sector) => sector.name.toLowerCase()).join(' and ');
  const detail = district && district.toLowerCase() !== loc.name.toLowerCase()
    ? ` as well as ${district}`
    : '';
  const description = `Hire temporary, contract or permanent staff in ${loc.name}${detail}. Speak to RD1 about ${focus} recruitment.`;

  const questions: Faq[] = [{
    question: `What should I include when booking staff in ${loc.name}?`,
    answer: nextDistrict
      ? `Give the job title, site postcode, shift hours and numbers needed. If the team will cover more than one site, such as ${district} and ${nextDistrict}, give a reporting point and shift for each.`
      : `Give the postcode for the ${loc.name} assignment, shift times, start date and qualifications. Let us know if the job is at a single site or involves travel between premises.`,
  }];

  if (firstSite && transport) {
    questions.push({
      question: `How should I brief RD1 for an early or late shift near ${firstSite}?`,
      answer: `Include the gate or building entrance, induction time and practical travel options around ${transport}. Confirm whether anyone needs their own transport before the start date.`,
    });
  }

  return { intro, description, sectors, questions, hasLocalDetail: Boolean(editedBrief || (firstSite && transport)) };
}
