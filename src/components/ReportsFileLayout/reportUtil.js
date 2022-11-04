export const formatDataForPolls = (data) => {
    let exportData = [];
    let chunks = 10;
    for(var i=0;i<data.length;i++) {
        for(var t=0;t<data[i].length;t++) {
            if(data[i][t].chartsType !== "Polls") exportData.push([data[i][t]]);
            else {
                for(var j=0;j<data[i][t].datasets.length;j+=chunks) {
                    let labels = data[i][t].labels.slice(j, j+chunks);
                    let datasets = data[i][t].datasets.slice(j, j+chunks);
                    
                    exportData.push([
                        {
                            title: data[i][t].title,
                            labels,
                            datasets,
                            total: data[i][t].total,
                            chartsType: "Polls",
                            indx: j
                        }
                    ]);
                }
            }
        }
    }

    return exportData;
}