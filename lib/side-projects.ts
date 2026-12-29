/** Side projects, described from each repository's own README and files. */
export interface SideProject {
  name: string;
  about: string;
  tools: string[];
  /** Repository names under github.com/ShallyUjjwal. */
  repos: string[];
}

export const SIDE_PROJECTS: { group: string; items: SideProject[] }[] = [
  {
    group: "Data Analysis",
    items: [
      { name: "SQL Data Analytics", about: "SQL scripts that explore a dataset and report on rankings, trends, segments and customers.", tools: ["SQL"], repos: ["Sql-data-analytics-project"] },
      { name: "Paris 2024 Olympics Dashboard", about: "An interactive dashboard of medals, countries, athletes and trends, using Kaggle data.", tools: ["Power BI", "Python", "Figma"], repos: ["PowerBI-olympics-dashboard"] },
      { name: "HR Analytics Dashboard", about: "A two-page view of hiring, attrition and demographics, built on synthetic employee data.", tools: ["Tableau", "Python"], repos: ["tableau-HR-Dashboard"] },
      { name: "Customer Churn Analysis", about: "Exploratory analysis of a telecom dataset to find what drives customers to leave.", tools: ["Python", "pandas", "seaborn"], repos: ["Python-CustomerChrun"] },
    ],
  },
  {
    group: "Data Engineering",
    items: [
      { name: "SQL Data Warehouse", about: "ERP and CRM sales data taken through Bronze, Silver and Gold layers into a star schema.", tools: ["SQL Server"], repos: ["Sql-data-warehouse-project"] },
      { name: "CareSync Healthcare Pipeline", about: "Healthcare data processed for reporting. Built while following a hands-on Azure tutorial.", tools: ["Azure Data Factory", "Databricks", "PySpark"], repos: ["databrickscaresync", "caresyncadfrepo"] },
      { name: "Real-Time Streaming Pipeline", about: "Generates customer events, validates them in Kafka and stores the results in Databricks.", tools: ["Kafka", "Databricks", "Python", "Docker"], repos: ["kafka"] },
      { name: "Flight Data Pipeline", about: "Scheduled collection of flight data from the OpenSky Network, cleaned and summarised in layers.", tools: ["Airflow", "Python", "Docker"], repos: ["airflow"] },
      { name: "Hotel Booking Analytics", about: "Raw booking data cleaned and aggregated into KPIs, with a small dashboard app.", tools: ["Snowflake", "SQL", "Streamlit"], repos: ["hotel-booking-analysis-snowflake"] },
    ],
  },
];
