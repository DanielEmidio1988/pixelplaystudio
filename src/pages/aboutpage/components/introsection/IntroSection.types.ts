export interface IIntroSectionCardProps{
    metrics: IMetric[];
}

export interface IMetric {
    label: string;
    description: string;
    color: string;
}