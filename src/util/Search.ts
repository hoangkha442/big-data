import SearchJob from "@splunk/search-job";

export interface ITable {
  fields: string[];
  columns: string[][];
  name: string;
  json?: {}
}

// export let SearchManager: any;

export const searchId = "listings-search";
export const performSearch = async (
  timeEarliest: string,
  timeLatest: string,
  searchQuery: string,
  tableName: string,
  output?: string,
): Promise<ITable> => {
  try {
    let outputMode = 'json_cols';
    if (output) {
      outputMode = output;
    }
    const searchManager = await SearchJob.create(
      {
        earliest_time: timeEarliest,
        latest_time: timeLatest,
        preview: false,
        cache: true,
        search: searchQuery,
      },
    );

    const result = await searchManager
      .getResults({ output_mode: outputMode, count: 0 })
      .first()
      .toPromise();


    const columns = result.columns;
    const fields = result.fields;
    const json = result;

    return {
      fields,
      columns,
      name: tableName,
      json: json
    };
  } catch (error) {
    console.error('Error occurred:', error);
    throw error; // Re-throw the error to be caught by the caller
  }
};

/**
 * Converts an ITable into a IListing[] array.
 * @param table A table containing rows of events.
 * @returns A formated array.
 */
