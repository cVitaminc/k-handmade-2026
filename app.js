const CAT_BY_ID = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

const ISLAND_COLUMNS = [
  {
    id: "L",
    blocks: [
      {
        cols: 3, rows: 6, colWidths: "44px 44px 20px",
        items: [
          ["L-52", 1, 1, 1, 2], ["L-53", 2, 1, 1, 1],
          ["L-51", 2, 2, 1, 1],
          ["L-48", 1, 3, 1, 2], ["L-49", 2, 3, 1, 1],
          ["L-47", 2, 4, 1, 1],
          ["L-44", 1, 5, 1, 2], ["L-45", 2, 5, 1, 1],
          ["L-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["L-34", 1, 1, 1, 2], ["L-37", 2, 1, 1, 1],
          ["L-35", 2, 2, 1, 1],
          ["L-33", 2, 3, 1, 1],
          ["L-30", 1, 4, 1, 2], ["L-31", 2, 4, 1, 1],
          ["L-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["L-26", 1, 1, 1, 2], ["L-25", 2, 1, 1, 1],
          ["L-23", 2, 2, 1, 1],
          ["L-22", 1, 3, 1, 1], ["L-21", 2, 3, 1, 1],
          ["L-20", 1, 4, 1, 1], ["L-19", 2, 4, 1, 1],
          ["L-16", 1, 5, 1, 2], ["L-17", 2, 5, 1, 1],
          ["L-15", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["L-04", 1, 1, 2, 2],
          ["L-08", 1, 3, 1, 1], ["L-07", 2, 3, 1, 1],
          ["L-06", 1, 4, 1, 1], ["L-05", 2, 4, 1, 1],
          ["L-02", 1, 5, 2, 2]
        ]
      }
    ]
  },
  {
    id: "K",
    blocks: [
      {
        cols: 2, rows: 5,
        rowHeights: "27px 27px 27px 41px 41px",
        items: [
          ["K-54", 1, 1, 1, 1], ["K-53", 2, 1, 1, 1],
          ["K-52", 1, 2, 1, 1], ["K-51", 2, 2, 1, 1],
          ["K-48", 1, 3, 1, 1], ["K-45", 2, 3, 1, 2],
          ["K-46", 1, 4, 1, 1],
          ["K-44", 1, 5, 1, 1], ["K-43", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["K-38", 1, 1, 1, 1], ["K-37", 2, 1, 1, 1],
          ["K-36", 1, 2, 1, 1], ["K-35", 2, 2, 1, 1],
          ["K-34", 1, 3, 1, 1], ["K-33", 2, 3, 1, 1],
          ["K-32", 1, 4, 1, 1], ["K-31", 2, 4, 1, 1],
          ["K-30", 1, 5, 1, 1], ["K-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["K-26", 1, 1, 1, 1], ["K-25", 2, 1, 1, 1],
          ["K-24", 1, 2, 1, 1], ["K-23", 2, 2, 1, 1],
          ["K-22", 1, 3, 1, 1], ["K-21", 2, 3, 1, 1],
          ["K-15", 1, 4, 2, 3]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["K-08", 1, 1, 2, 1],
          ["K-07", 2, 2, 1, 1],
          ["K-06", 1, 3, 1, 1], ["K-05", 2, 3, 1, 1],
          ["K-04", 1, 4, 1, 1], ["K-03", 2, 4, 1, 1],
          ["K-02", 1, 5, 2, 2]
        ]
      }
    ]
  },
  {
    id: "J",
    blocks: [
      {
        cols: 2, rows: 6,
        items: [
          ["J-54", 1, 1, 1, 1], ["J-53", 2, 1, 1, 1],
          ["J-52", 1, 2, 1, 1], ["J-49", 2, 2, 1, 2],
          ["J-48", 1, 3, 1, 1],
          ["J-46", 1, 4, 1, 1], ["PILLAR", 2, 4, 1, 1],
          ["J-44", 1, 5, 1, 1], ["J-43", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["J-38", 1, 1, 1, 1], ["J-37", 2, 1, 1, 1],
          ["J-36", 1, 2, 1, 1], ["J-35", 2, 2, 1, 1],
          ["J-34", 1, 3, 1, 1], ["J-33", 2, 3, 1, 1],
          ["J-32", 1, 4, 1, 1], ["J-31", 2, 4, 1, 1],
          ["J-30", 1, 5, 1, 1], ["J-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["J-26", 1, 1, 1, 1], ["J-25", 2, 1, 1, 1],
          ["J-24", 1, 2, 1, 1], ["J-23", 2, 2, 1, 1],
          ["J-22", 1, 3, 1, 1], ["PILLAR", 2, 3, 1, 1],
          ["J-20", 1, 4, 1, 1], ["J-19", 2, 4, 1, 1],
          ["J-18", 1, 5, 1, 1], ["J-17", 2, 5, 1, 1],
          ["J-16", 1, 6, 1, 1], ["J-15", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["J-12", 1, 1, 1, 1], ["J-11", 2, 1, 1, 1],
          ["J-10", 1, 2, 1, 1], ["J-09", 2, 2, 1, 1],
          ["J-08", 1, 3, 1, 1], ["J-07", 2, 3, 1, 1],
          ["J-06", 1, 4, 1, 1], ["J-05", 2, 4, 1, 1],
          ["J-04", 1, 5, 1, 1], ["J-03", 2, 5, 1, 1],
          ["J-02", 1, 6, 1, 1], ["J-01", 2, 6, 1, 1]
        ]
      }
    ]
  },
  {
    id: "I",
    blocks: [
      {
        cols: 2, rows: 6,
        items: [
          ["I-54", 1, 1, 1, 1], ["I-53", 2, 1, 1, 1],
          ["I-52", 1, 2, 1, 1], ["I-51", 2, 2, 1, 1],
          ["I-50", 1, 3, 1, 1], ["I-49", 2, 3, 1, 1],
          ["I-48", 1, 4, 1, 1], ["I-47", 2, 4, 1, 1],
          ["I-46", 1, 5, 1, 1], ["I-45", 2, 5, 1, 1],
          ["I-44", 1, 6, 1, 1], ["I-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["I-38", 1, 1, 1, 1], ["I-37", 2, 1, 1, 1],
          ["I-36", 1, 2, 1, 1], ["I-35", 2, 2, 1, 1],
          ["I-34", 1, 3, 1, 1], ["I-33", 2, 3, 1, 1],
          ["I-32", 1, 4, 1, 1], ["I-31", 2, 4, 1, 1],
          ["I-30", 1, 5, 1, 1], ["I-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["I-22", 1, 1, 1, 1], ["I-21", 2, 1, 1, 1],
          ["I-20", 1, 2, 1, 1], ["I-19", 2, 2, 1, 1],
          ["I-15", 1, 3, 2, 2]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["I-12", 1, 1, 1, 1], ["I-11", 2, 1, 1, 1],
          ["I-10", 1, 2, 1, 1], ["I-09", 2, 2, 1, 1],
          ["I-08", 1, 3, 1, 1], ["I-07", 2, 3, 1, 1],
          ["I-06", 1, 4, 1, 1], ["I-05", 2, 4, 1, 1],
          ["I-04", 1, 5, 1, 1], ["I-03", 2, 5, 1, 1],
          ["I-02", 1, 6, 1, 1], ["I-01", 2, 6, 1, 1]
        ]
      }
    ]
  },
  {
    id: "H",
    blocks: [
      {
        cols: 2, rows: 6,
        items: [
          ["H-54", 1, 1, 1, 1], ["H-53", 2, 1, 1, 1],
          ["H-52", 1, 2, 1, 1], ["H-51", 2, 2, 1, 1],
          ["H-50", 1, 3, 1, 1], ["H-49", 2, 3, 1, 1],
          ["H-48", 1, 4, 1, 1], ["H-47", 2, 4, 1, 1],
          ["H-46", 1, 5, 1, 1], ["H-45", 2, 5, 1, 1],
          ["H-44", 1, 6, 1, 1], ["H-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["H-38", 1, 1, 1, 1], ["H-37", 2, 1, 1, 1],
          ["H-36", 1, 2, 1, 1], ["H-35", 2, 2, 1, 1],
          ["H-34", 1, 3, 1, 1], ["H-33", 2, 3, 1, 1],
          ["H-32", 1, 4, 1, 1], ["H-31", 2, 4, 1, 1],
          ["H-30", 1, 5, 1, 1], ["H-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["H-26", 1, 1, 1, 1], ["H-25", 2, 1, 1, 1],
          ["H-24", 1, 2, 1, 1], ["H-23", 2, 2, 1, 1],
          ["H-22", 1, 3, 1, 1], ["H-21", 2, 3, 1, 1],
          ["H-20", 1, 4, 1, 1], ["H-19", 2, 4, 1, 1],
          ["H-18", 1, 5, 1, 1], ["H-17", 2, 5, 1, 1],
          ["H-16", 1, 6, 1, 1], ["H-15", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["H-12", 1, 1, 1, 1], ["H-11", 2, 1, 1, 1],
          ["H-10", 1, 2, 1, 1], ["H-09", 2, 2, 1, 1],
          ["H-08", 1, 3, 1, 1], ["H-07", 2, 3, 1, 1],
          ["H-06", 1, 4, 1, 1], ["H-05", 2, 4, 1, 1],
          ["H-04", 1, 5, 1, 1], ["H-03", 2, 5, 1, 1],
          ["H-02", 1, 6, 1, 1], ["H-01", 2, 6, 1, 1]
        ]
      }
    ]
  },
  {
    id: "G",
    blocks: [
      {
        cols: 2, rows: 6,
        items: [
          ["G-54", 1, 1, 1, 1], ["G-53", 2, 1, 1, 1],
          ["G-52", 1, 2, 1, 1], ["G-51", 2, 2, 1, 1],
          ["G-50", 1, 3, 1, 1], ["G-49", 2, 3, 1, 1],
          ["G-48", 1, 4, 1, 1], ["G-47", 2, 4, 1, 1],
          ["G-46", 1, 5, 1, 1], ["G-45", 2, 5, 1, 1],
          ["G-44", 1, 6, 1, 1], ["G-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["G-38", 1, 1, 1, 1], ["G-37", 2, 1, 1, 1],
          ["G-36", 1, 2, 1, 1], ["G-35", 2, 2, 1, 1],
          ["G-34", 1, 3, 1, 1], ["G-33", 2, 3, 1, 1],
          ["G-32", 1, 4, 1, 1], ["G-31", 2, 4, 1, 1],
          ["G-30", 1, 5, 1, 1], ["G-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["G-26", 1, 1, 1, 1], ["G-25", 2, 1, 1, 1],
          ["G-24", 1, 2, 1, 1], ["G-23", 2, 2, 1, 1],
          ["G-22", 1, 3, 1, 1], ["G-21", 2, 3, 1, 1],
          ["G-20", 1, 4, 1, 1], ["G-19", 2, 4, 1, 1],
          ["G-18", 1, 5, 1, 1], ["G-17", 2, 5, 1, 1],
          ["G-16", 1, 6, 1, 1], ["G-15", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["G-11", 1, 1, 2, 2],
          ["G-07", 2, 3, 1, 2],
          ["G-06", 1, 4, 1, 1],
          ["G-05", 2, 5, 1, 1],
          ["G-01", 1, 5, 2, 2]
        ]
      }
    ]
  },
  {
    id: "F",
    blocks: [
      {
        cols: 2, rows: 4,
        items: [
          ["F-64", 1, 1, 1, 1], ["F-63", 2, 1, 1, 1],
          ["F-62", 1, 2, 1, 1], ["F-61", 2, 2, 1, 1],
          ["F-60", 1, 3, 1, 1], ["F-59", 2, 3, 1, 1],
          ["F-58", 1, 4, 1, 1], ["F-57", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["F-54", 1, 1, 1, 1], ["F-53", 2, 1, 1, 1],
          ["F-52", 1, 2, 1, 1], ["F-51", 2, 2, 1, 1],
          ["F-50", 1, 3, 1, 1], ["F-49", 2, 3, 1, 1],
          ["PILLAR", 1, 4, 1, 1], ["F-47", 2, 4, 1, 1],
          ["F-46", 1, 5, 1, 1], ["F-45", 2, 5, 1, 1],
          ["F-44", 1, 6, 1, 1], ["F-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["F-38", 1, 1, 1, 1], ["F-37", 2, 1, 1, 1],
          ["F-36", 1, 2, 1, 1], ["F-35", 2, 2, 1, 1],
          ["F-34", 1, 3, 1, 1], ["F-33", 2, 3, 1, 1],
          ["F-32", 1, 4, 1, 1], ["F-31", 2, 4, 1, 1],
          ["F-30", 1, 5, 1, 1], ["F-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["F-26", 1, 1, 1, 1], ["F-25", 2, 1, 1, 1],
          ["F-24", 1, 2, 1, 1], ["F-23", 2, 2, 1, 1],
          ["PILLAR", 1, 3, 1, 1], ["F-21", 2, 3, 1, 1],
          ["F-20", 1, 4, 1, 1], ["F-19", 2, 4, 1, 1],
          ["F-18", 1, 5, 1, 1], ["F-17", 2, 5, 1, 1],
          ["F-16", 1, 6, 1, 1], ["F-15", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["F-12", 1, 1, 1, 1], ["F-11", 2, 1, 1, 1],
          ["F-10", 1, 2, 1, 1], ["F-09", 2, 2, 1, 1],
          ["F-08", 1, 3, 1, 1], ["F-07", 2, 3, 1, 1],
          ["F-06", 1, 4, 1, 1], ["F-05", 2, 4, 1, 1],
          ["F-04", 1, 5, 1, 1], ["F-03", 2, 5, 1, 1],
          ["F-02", 1, 6, 1, 1], ["F-01", 2, 6, 1, 1]
        ]
      }
    ]
  },
  {
    id: "E",
    blocks: [
      {
        cols: 2, rows: 4,
        items: [
          ["E-60", 1, 1, 1, 2], ["E-63", 2, 1, 1, 1],
          ["E-61", 2, 2, 1, 1],
          ["E-58", 1, 3, 1, 2], ["E-59", 2, 3, 1, 1],
          ["E-57", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["E-48", 1, 1, 1, 2], ["E-47", 2, 1, 1, 2],
          ["E-46", 1, 3, 1, 2], ["E-45", 2, 3, 1, 2],
          ["E-44", 1, 5, 1, 2], ["E-43", 2, 5, 1, 2]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["E-38", 1, 1, 1, 2], ["E-37", 2, 1, 1, 1],
          ["E-35", 2, 2, 1, 1],
          ["E-36", 1, 3, 1, 2], ["E-30", 2, 3, 1, 2],
          ["E-29", 2, 5, 1, 2]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["E-22", 1, 1, 1, 2], ["E-21", 2, 1, 1, 2],
          ["E-20", 1, 3, 1, 1], ["E-19", 2, 3, 1, 1],
          ["E-18", 1, 4, 1, 1], ["E-17", 2, 4, 1, 1],
          ["E-16", 1, 5, 1, 2], ["E-15", 2, 5, 1, 2]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["E-08", 1, 1, 1, 2], ["E-07", 2, 1, 1, 2],
          ["E-06", 1, 3, 1, 2], ["E-05", 2, 3, 1, 2],
          ["E-04", 1, 5, 1, 1], ["E-03", 2, 5, 1, 1],
          ["E-02", 1, 6, 1, 1], ["E-01", 2, 6, 1, 1]
        ]
      }
    ]
  },
  {
    id: "D",
    blocks: [
      {
        cols: 2, rows: 4,
        items: [
          ["D-64", 1, 1, 1, 1], ["D-63", 2, 1, 1, 1],
          ["D-62", 1, 2, 1, 1], ["D-61", 2, 2, 1, 1],
          ["D-60", 1, 3, 1, 1], ["D-59", 2, 3, 1, 1],
          ["D-58", 1, 4, 1, 1], ["D-57", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["D-54", 1, 1, 1, 2], ["D-53", 2, 1, 1, 1],
          ["D-51", 2, 2, 1, 1],
          ["D-50", 1, 3, 1, 1], ["D-49", 2, 3, 1, 1],
          ["D-45", 1, 4, 2, 2],
          ["D-44", 1, 6, 1, 1], ["D-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["D-38", 1, 1, 1, 1], ["D-37", 2, 1, 1, 1],
          ["D-36", 1, 2, 1, 1], ["D-35", 2, 2, 1, 1],
          ["D-34", 1, 3, 1, 1], ["D-33", 2, 3, 1, 1],
          ["D-32", 1, 4, 1, 1], ["D-31", 2, 4, 1, 2],
          ["D-30", 1, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["D-22", 1, 1, 1, 1], ["D-21", 2, 1, 1, 1],
          ["D-20", 1, 2, 1, 1], ["D-19", 2, 2, 1, 1],
          ["D-18", 1, 3, 1, 1], ["D-17", 2, 3, 1, 1],
          ["D-16", 1, 4, 1, 1], ["D-15", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["D-08", 1, 1, 1, 1], ["D-07", 2, 1, 1, 1],
          ["D-06", 1, 2, 1, 1], ["D-05", 2, 2, 1, 1],
          ["D-04", 1, 3, 2, 2],
          ["D-02", 1, 5, 2, 2]
        ]
      }
    ]
  },
  {
    id: "C",
    blocks: [
      {
        cols: 2, rows: 4,
        items: [
          ["C-64", 1, 1, 1, 1], ["C-63", 2, 1, 1, 1],
          ["C-59", 1, 2, 2, 2],
          ["C-58", 1, 4, 1, 1], ["C-57", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["C-54", 1, 1, 1, 2], ["C-53", 2, 1, 1, 1],
          ["C-52", 2, 2, 1, 1],
          ["C-50", 1, 3, 1, 1], ["C-49", 2, 3, 1, 1],
          ["PILLAR", 1, 4, 1, 1], ["C-47", 2, 4, 1, 1],
          ["C-46", 1, 5, 1, 1], ["C-45", 2, 5, 1, 1],
          ["C-44", 1, 6, 1, 1], ["C-43", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["C-38", 1, 1, 1, 1], ["C-37", 2, 1, 1, 1],
          ["C-36", 1, 2, 1, 1], ["C-35", 2, 2, 1, 1],
          ["C-34", 1, 3, 1, 1], ["C-33", 2, 3, 1, 1],
          ["C-32", 1, 4, 1, 1], ["C-31", 2, 4, 1, 1],
          ["C-30", 1, 5, 1, 1], ["C-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["C-22", 1, 1, 1, 1], ["C-21", 2, 1, 1, 1],
          ["PILLAR", 1, 2, 1, 1], ["C-19", 2, 2, 1, 1],
          ["C-16", 1, 3, 1, 2], ["C-15", 2, 3, 1, 2]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["C-08", 1, 1, 1, 1], ["C-07", 2, 1, 1, 1],
          ["C-06", 1, 2, 1, 1], ["C-05", 2, 2, 1, 2],
          ["C-04", 1, 3, 1, 1],
          ["C-03", 1, 4, 1, 1], ["C-02", 2, 4, 1, 1],
          ["C-01", 1, 5, 2, 2]
        ]
      }
    ]
  },
  {
    id: "B",
    blocks: [
      {
        cols: 2, rows: 4,
        items: [
          ["B-64", 1, 1, 1, 1], ["B-63", 2, 1, 1, 1],
          ["B-62", 1, 2, 1, 1], ["B-61", 2, 2, 1, 1],
          ["B-60", 1, 3, 1, 1], ["B-59", 2, 3, 1, 1],
          ["B-58", 1, 4, 1, 1], ["B-57", 2, 4, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["B-54", 1, 1, 1, 2], ["B-53", 2, 1, 1, 1],
          ["B-51", 2, 2, 1, 1],
          ["B-50", 1, 3, 1, 1], ["B-49", 2, 3, 1, 1],
          ["B-48", 1, 4, 1, 1], ["B-47", 2, 4, 1, 1],
          ["B-45", 1, 5, 1, 2], ["B-46", 2, 5, 1, 1],
          ["B-44", 2, 6, 1, 1]
        ]
      },
      {
        cols: 2, rows: 5,
        items: [
          ["B-38", 1, 1, 1, 2], ["B-37", 2, 1, 1, 2],
          ["B-33", 1, 3, 1, 1], ["B-31", 2, 3, 1, 2],
          ["B-30", 1, 4, 1, 2],
          ["B-29", 2, 5, 1, 1]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["B-22", 1, 1, 1, 1], ["B-21", 2, 1, 1, 1],
          ["B-20", 1, 2, 1, 1], ["B-19", 2, 2, 1, 1],
          ["B-15", 1, 3, 2, 3]
        ]
      },
      {
        cols: 2, rows: 6,
        items: [
          ["B-12", 1, 1, 1, 1], ["B-11", 2, 1, 1, 1],
          ["B-10", 1, 2, 1, 1], ["B-09", 2, 2, 1, 1],
          ["B-08", 1, 3, 1, 1], ["B-07", 2, 3, 1, 1],
          ["B-06", 1, 4, 1, 1], ["B-05", 2, 4, 1, 1],
          ["B-01", 1, 5, 2, 2]
        ]
      }
    ]
  }
];

const NORTH_A_SEQUENCE = [
  ["A-53", 1], ["A-52", 1], ["A-51", 1], ["A-50", 1], ["A-49", 1], ["A-48", 1], ["A-47", 1],
  ["A-46", 2],
  ["AISLE", 0.6],
  ["A-44", 1], ["A-43", 1], ["A-42", 1], ["A-41", 1], ["A-40", 1], ["A-39", 1], ["A-38", 1], ["A-37", 1],
  ["A-36", 2]
];

const EAST_A_SEQUENCE = [
  { code: "A-34", rs: 2 }, "A-33", "A-32", "A-31", "A-30", "A-29", "A-28", "A-27", "A-26",
  "AISLE",
  "A-23", "A-22", "A-21", "A-20", "A-19", "A-18", "A-17", "A-16", { code: "A-15", rs: 3 },
  "AISLE",
  "A-12", "A-11", "A-10", "A-09", { code: "A-05", rs: 4 }, "A-04", "A-03", "A-02", "A-01"
];

let activeCategory = null;
let showAllColors = false;
let selectedBoothCode = null;
let searchQuery = "";
let scale = 1, translateX = 16, translateY = 16;
let isPanning = false, panStartX = 0, panStartY = 0, dragMoved = false;
let pinchStartDist = 0, pinchStartScale = 1, pinchMidX = 0, pinchMidY = 0;

const mapViewport = document.getElementById("mapViewport");
const mapStage = document.getElementById("mapStage");
const hoverTooltip = document.getElementById("hoverTooltip");
const floatPopover = document.getElementById("floatPopover");

function createBoothCell(code, options = {}) {
  const vendor = BOOTH_MAP[code];
  const merged = MERGED_BOOTHS[code];
  const cs = options.cs || (merged ? merged[0] : 1);
  const rs = options.rs || (merged ? merged[1] : 1);

  const cell = document.createElement("div");
  cell.className = "booth-cell";
  cell.dataset.code = code;

  if (cs > 1 || rs > 1 || merged) cell.classList.add("is-large");
  if (options.gridCol && options.gridRow) {
    cell.style.gridColumn = `${options.gridCol} / span ${cs}`;
    cell.style.gridRow = `${options.gridRow} / span ${rs}`;
  } else if (rs > 1) {
    cell.style.gridRow = `span ${rs}`;
  }

  const codeSpan = document.createElement("span");
  codeSpan.textContent = code;
  cell.appendChild(codeSpan);

  if (merged && (cs > 1 || rs > 1)) {
    const badge = document.createElement("span");
    badge.className = "size-badge";
    badge.textContent = `${cs}×${rs}`;
    cell.appendChild(badge);
  }

  if (!vendor) {
    cell.classList.add("unassigned");
    return cell;
  }

  const cat = CAT_BY_ID[vendor.category];
  cell.style.setProperty("--cat-color", cat.color);
  cell.dataset.category = vendor.category;

  cell.addEventListener("pointerdown", () => {
    hideHoverTooltip();
  });
  cell.addEventListener("mouseenter", (e) => {
    if (e.pointerType === "touch") return;
    vendor.booths.forEach(c => document.querySelectorAll(`.booth-cell[data-code="${c}"]`).forEach(el => el.classList.add("is-hovered")));
    showHoverTooltip(e, code, vendor, cat);
  });
  cell.addEventListener("mousemove", moveHoverTooltip);
  cell.addEventListener("mouseleave", () => {
    vendor.booths.forEach(c => document.querySelectorAll(`.booth-cell[data-code="${c}"]`).forEach(el => el.classList.remove("is-hovered")));
    hideHoverTooltip();
  });
  cell.addEventListener("click", (e) => {
    if (dragMoved) return;
    e.stopPropagation();
    hideHoverTooltip();
    openFloatPopover(code, vendor, cat, e.clientX + 10, e.clientY + 10);
  });

  return cell;
}

function renderFloorplan() {
  const topPRow = document.getElementById("topPRow");
  ["P-13", "P-14", "P-15", "P-16", "P-17", "P-18", "P-19"].forEach(code => {
    const cell = createBoothCell(code);
    cell.style.border = "1px solid #64748B";
    topPRow.appendChild(cell);
  });

  const northARow = document.getElementById("northARow");
  northARow.style.gridTemplateColumns = NORTH_A_SEQUENCE.map(([, w]) => `${w}fr`).join(" ");
  NORTH_A_SEQUENCE.forEach(([code]) => {
    if (code === "AISLE") {
      const aisle = document.createElement("div");
      aisle.className = "north-a-aisle";
      northARow.appendChild(aisle);
    } else {
      northARow.appendChild(createBoothCell(code));
    }
  });

  const leftTopPGrid = document.getElementById("leftTopPGrid");
  leftTopPGrid.style.gridTemplateRows = "repeat(4, 34px)";
  [{ code: "P-08", rs: 2 }, { code: "P-06", rs: 1 }, { code: "P-05", rs: 1 }].forEach(item => {
    leftTopPGrid.appendChild(createBoothCell(item.code, { rs: item.rs }));
  });

  const leftBottomPGrid = document.getElementById("leftBottomPGrid");
  leftBottomPGrid.style.gridTemplateRows = "repeat(4, 34px)";
  [{ code: "P-03", rs: 2 }, { code: "P-01", rs: 2 }].forEach(item => {
    leftBottomPGrid.appendChild(createBoothCell(item.code, { rs: item.rs }));
  });

  const islandsMatrix = document.getElementById("islandsMatrix");
  ISLAND_COLUMNS.forEach(col => {
    const colWrapper = document.createElement("div");
    colWrapper.className = "col-island-group";
    col.blocks.forEach(block => {
      const grid = document.createElement("div");
      grid.className = "block-grid";
      grid.style.gridTemplateColumns = block.colWidths || `repeat(${block.cols}, var(--cell-w))`;
      grid.style.gridTemplateRows = block.rowHeights || `repeat(${block.rows}, var(--cell-h))`;
      block.items.forEach(([code, gc, gr, cs, rs]) => {
        if (code === "PILLAR") {
          const pillar = document.createElement("div");
          pillar.className = "pillar-cell";
          pillar.style.gridColumn = `${gc} / span ${cs}`;
          pillar.style.gridRow = `${gr} / span ${rs}`;
          grid.appendChild(pillar);
        } else {
          grid.appendChild(createBoothCell(code, { gridCol: gc, gridRow: gr, cs, rs }));
        }
      });
      colWrapper.appendChild(grid);
    });
    islandsMatrix.appendChild(colWrapper);
  });

  const rightAColGrid = document.getElementById("rightAColGrid");
  EAST_A_SEQUENCE.forEach(entry => {
    if (entry === "AISLE") {
      const spacer = document.createElement("div");
      spacer.className = "a-aisle-spacer";
      rightAColGrid.appendChild(spacer);
    } else if (typeof entry === "string") {
      rightAColGrid.appendChild(createBoothCell(entry));
    } else {
      rightAColGrid.appendChild(createBoothCell(entry.code, { rs: entry.rs }));
    }
  });

  syncNorthAAlignment();
  syncTopPHeight();
}

function syncNorthAAlignment() {
  const wrapper = document.getElementById("northZoneWrapper");
  const northARow = document.getElementById("northARow");
  const f64El = document.querySelector('.booth-cell[data-code="F-64"]');
  const a34El = document.querySelector('.booth-cell[data-code="A-34"]');
  if (!wrapper || !northARow || !f64El || !a34El) return;

  const wrapRect = wrapper.getBoundingClientRect();
  const f64Rect = f64El.getBoundingClientRect();
  const a34Rect = a34El.getBoundingClientRect();

  northARow.style.left = `${Math.round((f64Rect.left - wrapRect.left) / scale)}px`;
  northARow.style.width = `${Math.round((a34Rect.right - f64Rect.left) / scale)}px`;
}

function syncTopPHeight() {
  const northARow = document.getElementById("northARow");
  const a53El = document.querySelector('.booth-cell[data-code="A-53"]');
  const f57El = document.querySelector('.booth-cell[data-code="F-57"]');
  const topPRow = document.getElementById("topPRow");
  if (!f57El || !topPRow || (!northARow && !a53El)) return;

  const topEdge = northARow ? northARow.getBoundingClientRect().top : a53El.getBoundingClientRect().top;
  const bottomEdge = f57El.getBoundingClientRect().bottom;
  const exactHeight = Math.round((bottomEdge - topEdge) / scale);

  topPRow.style.top = "0px";
  topPRow.querySelectorAll(".booth-cell").forEach(cell => {
    cell.style.height = `${exactHeight}px`;
  });
}

function showHoverTooltip(e, code, vendor, cat) {
  if (floatPopover.style.display === "block" || selectedBoothCode) return;

  document.getElementById("ttCode").textContent = code;
  document.getElementById("ttCat").textContent = cat.name;
  document.getElementById("ttName").textContent = vendor.ko;
  const enEl = document.getElementById("ttEn");
  enEl.textContent = vendor.en || "";
  enEl.style.display = vendor.en ? "block" : "none";
  hoverTooltip.style.borderLeftColor = cat.color;
  hoverTooltip.style.display = "block";
  moveHoverTooltip(e);
}

function moveHoverTooltip(e) {
  if (floatPopover.style.display === "block" || selectedBoothCode) {
    hideHoverTooltip();
    return;
  }
  const rect = hoverTooltip.getBoundingClientRect();
  let left = e.clientX + 14;
  let top = e.clientY - 46;
  if (left + rect.width > window.innerWidth - 10) left = e.clientX - rect.width - 14;
  if (top < 10) top = e.clientY + 18;
  hoverTooltip.style.left = `${left}px`;
  hoverTooltip.style.top = `${top}px`;
}

function hideHoverTooltip() { hoverTooltip.style.display = "none"; }

function openFloatPopover(code, vendor, cat, posX, posY) {
  hideHoverTooltip();
  selectedBoothCode = code;
  document.querySelectorAll(".booth-cell.is-selected").forEach(el => el.classList.remove("is-selected"));
  vendor.booths.forEach(bc => document.querySelectorAll(`.booth-cell[data-code="${bc}"]`).forEach(el => el.classList.add("is-selected")));

  document.querySelectorAll(".vendor-item.active").forEach(el => el.classList.remove("active"));
  const listItem = document.querySelector(`.vendor-item[data-vendor-id="${vendor.id}"]`);
  if (listItem) {
    listItem.classList.add("active");
    listItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  const merged = MERGED_BOOTHS[code];
  const customSizes = {
    "L-48": "2부스 병합(1×2)",
    "K-46": "1.5부스 확장",
    "K-44": "1.5부스 확장",
    "K-45": "3부스 병합(1×3)"
  };

  document.getElementById("fpHeader").style.backgroundColor = cat.color;
  document.getElementById("fpCategory").textContent = cat.name;
  document.getElementById("fpTitle").textContent = vendor.ko;
  document.getElementById("fpEn").textContent = vendor.en || "국문 간판 전용 출품업체";
  document.getElementById("fpBooth").textContent = vendor.booths.join(", ");
  document.getElementById("fpSize").textContent = customSizes[code] || (merged ? merged[2] : "1부스 (표준)");
  document.getElementById("fpZone").textContent = `COEX Hall B · ${code.split("-")[0]}구역`;

  floatPopover.style.display = "block";
  const rect = floatPopover.getBoundingClientRect();
  const finalX = (posX + rect.width > window.innerWidth - 8) ? (posX - rect.width - 20) : posX;
  const finalY = (posY + rect.height > window.innerHeight - 8) ? (posY - rect.height - 20) : posY;
  floatPopover.style.left = `${Math.max(8, finalX)}px`;
  floatPopover.style.top = `${Math.max(8, finalY)}px`;
}

function closePopover() {
  floatPopover.style.display = "none";
  selectedBoothCode = null;
  document.querySelectorAll(".booth-cell.is-selected").forEach(el => el.classList.remove("is-selected"));
  document.querySelectorAll(".vendor-item.active").forEach(el => el.classList.remove("active"));
}

function renderCategories() {
  const bar = document.getElementById("categoryBar");
  CATEGORIES.forEach(cat => {
    const chip = document.createElement("button");
    chip.className = "cat-chip";
    chip.innerHTML = `<span class="cat-dot" style="background:${cat.color}"></span>${cat.name}`;
    chip.addEventListener("click", () => {
      if (activeCategory === cat.id) {
        activeCategory = null;
        chip.classList.remove("active");
        chip.style.backgroundColor = "";
      } else {
        document.querySelectorAll(".cat-chip").forEach(c => { c.classList.remove("active"); c.style.backgroundColor = ""; });
        activeCategory = cat.id;
        chip.classList.add("active");
        chip.style.backgroundColor = cat.color;
      }
      applyFilters();
    });
    bar.appendChild(chip);
  });
}

function renderVendorList() {
  const listEl = document.getElementById("vendorList");
  const countEl = document.getElementById("vendorCount");
  listEl.innerHTML = "";

  const q = searchQuery.trim().toLowerCase();
  const filtered = VENDOR_LIST.filter(v => {
    const catMatch = !activeCategory || v.category === activeCategory;
    const textMatch = !q || v.ko.toLowerCase().includes(q) || v.en.toLowerCase().includes(q) || v.booths.some(b => b.toLowerCase().includes(q));
    return catMatch && textMatch;
  });

  countEl.textContent = `${filtered.length}개`;
  filtered.forEach(v => {
    const cat = CAT_BY_ID[v.category];
    const item = document.createElement("div");
    item.className = "vendor-item";
    item.dataset.vendorId = v.id;
    if (selectedBoothCode && v.booths.includes(selectedBoothCode)) item.classList.add("active");

    item.innerHTML = `
      <div class="vi-booth" style="background:${cat.color}">${v.booths[0]}</div>
      <div class="vi-info">
        <div class="vi-name">${v.ko}</div>
        <div class="vi-sub">${cat.name}${v.en ? " · " + v.en : ""}</div>
      </div>
    `;

    item.addEventListener("mouseenter", () => v.booths.forEach(c => document.querySelectorAll(`.booth-cell[data-code="${c}"]`).forEach(el => el.classList.add("is-hovered"))));
    item.addEventListener("mouseleave", () => v.booths.forEach(c => document.querySelectorAll(`.booth-cell[data-code="${c}"]`).forEach(el => el.classList.remove("is-hovered"))));
    item.addEventListener("click", (e) => {
      const targetCode = v.booths[0];
      if (window.innerWidth <= 768) collapseMobileSidebar();
      focusBoothOnMap(targetCode);
      const cellEl = document.querySelector(`.booth-cell[data-code="${targetCode}"]`);
      if (cellEl) {
        const r = cellEl.getBoundingClientRect();
        openFloatPopover(targetCode, v, cat, r.left + r.width / 2 + 10, r.top + r.height / 2 + 10);
      } else {
        openFloatPopover(targetCode, v, cat, e.clientX + 10, e.clientY + 10);
      }
    });
    listEl.appendChild(item);
  });
}

function applyFilters() {
  const q = searchQuery.trim().toLowerCase();
  mapStage.classList.toggle("has-filter", Boolean(activeCategory));

  document.querySelectorAll(".booth-cell:not(.unassigned)").forEach(cell => {
    const code = cell.dataset.code;
    const vendor = BOOTH_MAP[code];
    if (!vendor) return;
    cell.classList.toggle("filter-match", Boolean(activeCategory && vendor.category === activeCategory));
    const searchMatch = Boolean(q) && (code.toLowerCase().includes(q) || vendor.ko.toLowerCase().includes(q) || vendor.en.toLowerCase().includes(q));
    cell.classList.toggle("search-hit", searchMatch);
  });
  renderVendorList();
}

function focusBoothOnMap(code) {
  const cellEl = document.querySelector(`.booth-cell[data-code="${code}"]`);
  if (!cellEl) return;
  const vpRect = mapViewport.getBoundingClientRect();
  const stageRect = mapStage.getBoundingClientRect();
  const cellRect = cellEl.getBoundingClientRect();
  const relX = (cellRect.left - stageRect.left) / scale;
  const relY = (cellRect.top - stageRect.top) / scale;
  if (scale < 1.05) scale = 1.15;
  translateX = vpRect.width / 2 - relX * scale - (cellRect.width / 2);
  translateY = vpRect.height / 2 - relY * scale - (cellRect.height / 2);
  updateTransform();
}

function updateTransform() {
  mapStage.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  document.getElementById("zoomLabel").textContent = `${Math.round(scale * 100)}%`;
}

function fitMapToViewport() {
  const vpRect = mapViewport.getBoundingClientRect();
  const stageW = mapStage.offsetWidth;
  const stageH = mapStage.offsetHeight;
  if (!stageW || !stageH) return;
  const fitScale = Math.min((vpRect.width - 40) / stageW, (vpRect.height - 40) / stageH, 1.15);
  scale = Math.max(0.4, Math.round(fitScale * 100) / 100);
  translateX = Math.max(12, (vpRect.width - stageW * scale) / 2);
  translateY = Math.max(12, (vpRect.height - stageH * scale) / 2);
  updateTransform();
}

mapViewport.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  isPanning = true;
  dragMoved = false;
  panStartX = e.clientX - translateX;
  panStartY = e.clientY - translateY;
});

window.addEventListener("mousemove", (e) => {
  if (!isPanning) return;
  const nextX = e.clientX - panStartX;
  const nextY = e.clientY - panStartY;
  if (Math.hypot(nextX - translateX, nextY - translateY) > 3) dragMoved = true;
  translateX = nextX;
  translateY = nextY;
  updateTransform();
});

window.addEventListener("mouseup", () => { isPanning = false; });

mapViewport.addEventListener("touchstart", (e) => {
  if (e.touches.length === 1) {
    isPanning = true;
    dragMoved = false;
    panStartX = e.touches[0].clientX - translateX;
    panStartY = e.touches[0].clientY - translateY;
  } else if (e.touches.length === 2) {
    isPanning = false;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    pinchStartDist = Math.hypot(dx, dy);
    pinchStartScale = scale;
    const rect = mapViewport.getBoundingClientRect();
    pinchMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
    pinchMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
  }
}, { passive: false });

mapViewport.addEventListener("touchmove", (e) => {
  e.preventDefault();
  if (e.touches.length === 1 && isPanning) {
    const nextX = e.touches[0].clientX - panStartX;
    const nextY = e.touches[0].clientY - panStartY;
    if (Math.hypot(nextX - translateX, nextY - translateY) > 3) dragMoved = true;
    translateX = nextX;
    translateY = nextY;
    updateTransform();
  } else if (e.touches.length === 2 && pinchStartDist > 0) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.hypot(dx, dy);
    const nextScale = Math.min(2.6, Math.max(0.35, pinchStartScale * (dist / pinchStartDist)));
    const ratio = nextScale / scale;
    translateX = pinchMidX - (pinchMidX - translateX) * ratio;
    translateY = pinchMidY - (pinchMidY - translateY) * ratio;
    scale = nextScale;
    updateTransform();
  }
}, { passive: false });

mapViewport.addEventListener("touchend", () => { isPanning = false; pinchStartDist = 0; });

mapViewport.addEventListener("click", (e) => {
  if (!dragMoved && !e.target.closest(".booth-cell")) closePopover();
});

mapViewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  const rect = mapViewport.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  const delta = e.deltaY < 0 ? 1.12 : 0.89;
  const nextScale = Math.min(2.6, Math.max(0.35, scale * delta));
  const ratio = nextScale / scale;
  translateX = mouseX - (mouseX - translateX) * ratio;
  translateY = mouseY - (mouseY - translateY) * ratio;
  scale = nextScale;
  updateTransform();
}, { passive: false });

document.getElementById("zoomInBtn").addEventListener("click", () => { scale = Math.min(2.6, scale * 1.18); updateTransform(); });
document.getElementById("zoomOutBtn").addEventListener("click", () => { scale = Math.max(0.35, scale / 1.18); updateTransform(); });
document.getElementById("zoomResetBtn").addEventListener("click", fitMapToViewport);

const toggleAllColorsBtn = document.getElementById("toggleAllColorsBtn");
toggleAllColorsBtn.addEventListener("click", () => {
  showAllColors = !showAllColors;
  toggleAllColorsBtn.classList.toggle("active", showAllColors);
  mapStage.classList.toggle("show-all-colors", showAllColors);
});

const toggleCategoryBarBtn = document.getElementById("toggleCategoryBarBtn");
const categoryBar = document.getElementById("categoryBar");
let isCategoryCollapsed = window.innerWidth <= 768;

function syncCategoryBarUI() {
  categoryBar.classList.toggle("is-collapsed", isCategoryCollapsed);
  toggleCategoryBarBtn.classList.toggle("active", isCategoryCollapsed);
  toggleCategoryBarBtn.textContent = isCategoryCollapsed ? "카테고리 펼치기 ▼" : "카테고리 접기 ▲";
}

toggleCategoryBarBtn.addEventListener("click", () => {
  isCategoryCollapsed = !isCategoryCollapsed;
  syncCategoryBarUI();
});

syncCategoryBarUI();

const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  searchClear.style.display = searchQuery ? "block" : "none";
  applyFilters();
});
searchClear.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  searchClear.style.display = "none";
  applyFilters();
});

document.getElementById("fpClose").addEventListener("click", closePopover);
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopover(); });

const verticalSplitter = document.getElementById("verticalSplitter");
const rightSidebar = document.getElementById("rightSidebar");
const mobileBackdrop = document.getElementById("mobileBackdrop");
let isResizingSidebar = false;

verticalSplitter.addEventListener("mousedown", (e) => {
  isResizingSidebar = true;
  document.body.style.cursor = "col-resize";
  e.preventDefault();
});
window.addEventListener("mousemove", (e) => {
  if (!isResizingSidebar) return;
  const clamped = Math.min(600, Math.max(220, window.innerWidth - e.clientX));
  rightSidebar.style.width = `${clamped}px`;
});
window.addEventListener("mouseup", () => {
  if (isResizingSidebar) { isResizingSidebar = false; document.body.style.cursor = ""; }
});

document.getElementById("mobileOpenListBtn").addEventListener("click", () => {
  rightSidebar.classList.remove("mobile-collapsed");
  mobileBackdrop.classList.add("active");
});
function collapseMobileSidebar() {
  rightSidebar.classList.add("mobile-collapsed");
  mobileBackdrop.classList.remove("active");
}
document.getElementById("mobileCollapseBtn").addEventListener("click", collapseMobileSidebar);
mobileBackdrop.addEventListener("click", collapseMobileSidebar);

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    syncNorthAAlignment();
    syncTopPHeight();
    fitMapToViewport();
  }, 150);
});

renderFloorplan();
renderCategories();
renderVendorList();
requestAnimationFrame(() => {
  syncNorthAAlignment();
  syncTopPHeight();
  fitMapToViewport();
});