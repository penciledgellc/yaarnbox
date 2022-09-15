const data = [
    {
        name: "Ford Vs Tesla",
        trivias: new Array(8).fill({
            labels: ["Ford", "Tesla", "Others"],
            data: [5, 21, 9],
            label: "Stats"
        }),
        surveys: new Array(8).fill({
            labels: ["Ford", "Tesla", "Others"],
            data: [5, 21, 9],
            label: "Stats"
        }),
        polls: new Array(6).fill({
            title: "Who wins it ?",
            labels: ["Ford","Tesla","Others"],
            data: [300,2743,500],
            total: 3543
        })
    },
    {
        name: "Addidas Vs Nike",
        trivias: new Array(6).fill({
            labels: ["Addidas", "Nike", "Others"],
            data: [5, 21, 9],
            label: "Stats"
        }),
        surveys: new Array(4).fill({
            labels: ["Addidas", "Nike", "Others"],
            data: [5, 21, 9],
            label: "Stats"
        }),
        polls: new Array(2).fill({
            title: "What's your preference ?",
            labels: ["Addidas","Nike","Others"],
            data: [300,2743,500],
            total: 3543
        })
    },
    {
        name: "LG Vs Sony",
        trivias: new Array(6).fill({
            labels: ["LG", "Sony", "Others"],
            data: [25, 21, 9],
            label: "Stats"
        }),
        surveys: new Array(3).fill({
            labels: ["LG", "Sony", "Others"],
            data: [25, 21, 9],
            label: "Stats"
        }),
        polls: new Array(1).fill({
            title: "Which do you prefer ?",
            labels: ["LG","Sony","Others"],
            data: [700,600,100],
            total: 1400
        })
    },
    {
        name: "Dano Vs Peak",
        trivias: new Array(6).fill({
            labels: ["Dano", "Peak", "Others"],
            data: [25, 21, 9],
            label: "Stats"
        }),
        surveys: new Array(8).fill({
            labels: ["Dano", "Peak", "Others"],
            data: [25, 21, 9],
            label: "Stats"
        }),
        polls: new Array(5).fill({
            title: "Which do you prefer ?",
            labels: ["Dano","Peak","Others"],
            data: [700,500,100],
            total: 1300
        })
    }
]

export default data;