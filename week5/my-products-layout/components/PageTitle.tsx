export type PageTitleProps = {
  title: string;
  subtitle: string;
};

export default function PageTitle ({title,subtitle} : {title: string, subtitle:string}) {
    return(
        <>
            <h2>{title}</h2>
            <p className="summary">{subtitle}</p>
        </>
    );
}