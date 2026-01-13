
export type TemplateType = 
  | 'traditional' 
  | 'midnight' 
  | 'modern' 
  | 'luxe' 
  | 'playful' 
  | 'nordic' 
  | 'rustic' 
  | 'retro';

export interface EventDetails {
  subject: string;
  date: string;
  venue: string;
  time: string;
}

export interface PosterConfig {
  template: TemplateType;
  language: string;
}
