//SVG
const SVG_NS = "http://www.w3.org/2000/svg";
const svg = document.createElementNS(SVG_NS, "svg");
const circle = document.createElementNS(SVG_NS, "circle");
const imageSourcePath = "./images/";

const gameBoardContainer = document.querySelector("#gameBoardContainer");

const playerHeading = document.querySelector("#playerHeading");
const metroLineHeading = document.querySelector("#metroLineHeading");
const timerHeading = document.querySelector("#timer");
const roundCounterHeading = document.querySelector("#roundCounterHeading");
const cardDrawnImage = document.querySelector("#cardDrawnImage");
const endRoundButton = document.querySelector("#endRound");

//Points
const scoreTrackDiv = document.querySelector("#scoreTrackDiv");
const pointingSquares = document.querySelectorAll("input.score-input");
const finalPointsHeading = document.querySelector("#finalPoints");

//Modal
const messageModal = document.querySelector("#messageModal");
const messageModalTitle = document.querySelector("#messageModalTitle");
const messageModalText = document.querySelector("#messageModalText");
const closeButton = document.querySelector("#closeButton");

//PlayerName
const url = new URL(window.location.href);
const playerName = url.searchParams.get("playerName");

const timer = setInterval(() => tick(), 1000);

let unit;

let chosenFromImage = null;
let chosenToImage = null;

let m = 0;
let s = 0;

const pointsByTrainStations = [0, 1, 2, 4, 6, 8, 11, 14, 17, 21, 25];

const stationsJSON = [
    { "id": 0, "x": 0, "y": 0, "type": "A", "train": false, "side": "Buda", "district": 0 },
    { "id": 1, "x": 2, "y": 0, "type": "B", "train": false, "side": "Buda", "district": 1 },
    { "id": 2, "x": 4, "y": 0, "type": "D", "train": false, "side": "Buda", "district": 2 },
    { "id": 3, "x": 6, "y": 0, "type": "D", "train": false, "side": "Pest", "district": 2 },
    { "id": 4, "x": 7, "y": 0, "type": "B", "train": false, "side": "Pest", "district": 3 },
    { "id": 5, "x": 9, "y": 0, "type": "C", "train": false, "side": "Pest", "district": 4 },
    { "id": 6, "x": 0, "y": 1, "type": "D", "train": false, "side": "Buda", "district": 1 },
    { "id": 7, "x": 1, "y": 1, "type": "B", "train": false, "side": "Buda", "district": 1 },
    { "id": 8, "x": 5, "y": 1, "type": "A", "train": false, "side": "Buda", "district": 2 },
    { "id": 9, "x": 8, "y": 1, "type": "C", "train": false, "side": "Pest", "district": 3 },
    { "id": 10, "x": 9, "y": 1, "type": "A", "train": false, "side": "Pest", "district": 3 },
    { "id": 11, "x": 2, "y": 2, "type": "D", "train": false, "side": "Buda", "district": 1 },
    { "id": 12, "x": 4, "y": 2, "type": "D", "train": false, "side": "Buda", "district": 2 },
    { "id": 13, "x": 5, "y": 2, "type": "D", "train": false, "side": "Buda", "district": 3 },
    { "id": 14, "x": 6, "y": 2, "type": "C", "train": false, "side": "Pest", "district": 3 },
    { "id": 15, "x": 9, "y": 2, "type": "D", "train": true, "side": "Pest", "district": 4 },
    { "id": 16, "x": 0, "y": 3, "type": "C", "train": false, "side": "Buda", "district": 5 },
    { "id": 17, "x": 2, "y": 3, "type": "B", "train": false, "side": "Buda", "district": 5 },
    { "id": 18, "x": 3, "y": 3, "type": "C", "train": false, "side": "Buda", "district": 6 },
    { "id": 19, "x": 7, "y": 3, "type": "A", "train": false, "side": "Pest", "district": 7 },
    { "id": 20, "x": 8, "y": 3, "type": "D", "train": false, "side": "Pest", "district": 7 },
    { "id": 21, "x": 0, "y": 4, "type": "B", "train": false, "side": "Buda", "district": 5 },
    { "id": 22, "x": 3, "y": 4, "type": "A", "train": false, "side": "Buda", "district": 6 },
    { "id": 23, "x": 4, "y": 4, "type": "B", "train": false, "side": "Buda", "district": 6 },
    { "id": 24, "x": 5, "y": 4, "type": "C", "train": false, "side": "Pest", "district": 6 },
    { "id": 25, "x": 6, "y": 4, "type": "A", "train": true, "side": "Pest", "district": 6 },
    { "id": 26, "x": 9, "y": 4, "type": "A", "train": false, "side": "Pest", "district": 7 },
    { "id": 27, "x": 0, "y": 5, "type": "A", "train": false, "side": "Buda", "district": 5 },
    { "id": 28, "x": 2, "y": 5, "type": "C", "train": false, "side": "Buda", "district": 5 },
    { "id": 29, "x": 5, "y": 5, "type": "D", "train": false, "side": "Pest", "district": 6 },
    { "id": 30, "x": 6, "y": 5, "type": "?", "train": false, "side": "Pest", "district": 6 },
    { "id": 31, "x": 9, "y": 5, "type": "B", "train": false, "side": "Pest", "district": 7 },
    { "id": 32, "x": 1, "y": 6, "type": "C", "train": false, "side": "Buda", "district": 5 },
    { "id": 33, "x": 3, "y": 6, "type": "D", "train": true, "side": "Buda", "district": 6 },
    { "id": 34, "x": 6, "y": 6, "type": "B", "train": false, "side": "Pest", "district": 6 },
    { "id": 35, "x": 7, "y": 6, "type": "D", "train": false, "side": "Pest", "district": 7 },
    { "id": 36, "x": 8, "y": 6, "type": "C", "train": true, "side": "Pest", "district": 7 },
    { "id": 37, "x": 0, "y": 7, "type": "B", "train": false, "side": "Buda", "district": 9 },
    { "id": 38, "x": 3, "y": 7, "type": "A", "train": false, "side": "Buda", "district": 10 },
    { "id": 39, "x": 4, "y": 7, "type": "B", "train": false, "side": "Buda", "district": 10 },
    { "id": 40, "x": 6, "y": 7, "type": "B", "train": false, "side": "Pest", "district": 10 },
    { "id": 41, "x": 9, "y": 7, "type": "A", "train": false, "side": "Pest", "district": 11 },
    { "id": 42, "x": 1, "y": 8, "type": "A", "train": false, "side": "Buda", "district": 9 },
    { "id": 43, "x": 2, "y": 8, "type": "B", "train": false, "side": "Buda", "district": 9 },
    { "id": 44, "x": 5, "y": 8, "type": "C", "train": false, "side": "Buda", "district": 10 },
    { "id": 45, "x": 8, "y": 8, "type": "D", "train": false, "side": "Pest", "district": 11 },
    { "id": 46, "x": 0, "y": 9, "type": "D", "train": false, "side": "Buda", "district": 8 },
    { "id": 47, "x": 2, "y": 9, "type": "C", "train": false, "side": "Buda", "district": 9 },
    { "id": 48, "x": 3, "y": 9, "type": "A", "train": true, "side": "Buda", "district": 10 },
    { "id": 49, "x": 6, "y": 9, "type": "D", "train": false, "side": "Buda", "district": 10 },
    { "id": 50, "x": 7, "y": 9, "type": "A", "train": false, "side": "Pest", "district": 11 },
    { "id": 51, "x": 8, "y": 9, "type": "C", "train": false, "side": "Pest", "district": 11 },
    { "id": 52, "x": 9, "y": 9, "type": "B", "train": false, "side": "Pest", "district": 12 }
]

const linesJSON = [
    { "id": 0, "name": "M1", "color": "#FFD800", "start": 19 },
    { "id": 1, "name": "M2", "color": "#E41F18", "start": 28 },
    { "id": 2, "name": "M3", "color": "#005CA5", "start": 3 },
    { "id": 3, "name": "M4", "color": "#4CA22F", "start": 39 }
]

const cardsJSON = [
    { "type": "A", "peron": 'középső' },
    { "type": "A", "peron": 'szélső' },
    { "type": "B", "peron": 'középső' },
    { "type": "B", "peron": 'szélső' },
    { "type": "C", "peron": 'középső' },
    { "type": "C", "peron": 'szélső' },
    { "type": "D", "peron": 'középső' },
    { "type": "D", "peron": 'szélső' },
    { "type": "?", "peron": 'középső' },
    { "type": "?", "peron": 'szélső' },
    // { "type": "V", "peron": 'középső' },
]
class Station {
    constructor(id, x, y, type, train, side, district) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.type = type;
        this.train = train;
        this.side = side;
        this.district = district;
        this.pointsPair = [this.x, this.y];
    }
}

class Line {
    constructor(id, name, color, start) {
        this.id = id;
        this.name = name;
        this.color = color;
        this.start = start;
        this.stations = [getStationById(start)];
        this.points = [];
    }
}

class Card {
    constructor(type, peron) {
        this.type = type;
        this.peron = peron;
    }
}

// class Szakasz {
//     constructor(stationFrom, stationTo) {
//         this.stationFrom = stationFrom
//         this.stationTo = stationTo
//     }
// }

class Messages {
    static E_NOT_90_OR_45 = "A két kiválasztott metróvonal nem tartja be a négyzetrács szabályait (nem 90 vagy 45 fokos a behúzni kívánt egyenes)!";
    static E_STATION_BETWEEN = "A kiválasztott szakasz másik megállót keresztez!";
    static E_FROM_TO_EQUAL = "Két különböző megállót kell kiválasztani!";
    static E_BOTH_ARE_ENDS = "A metróvonal két vége nem köthető össze!";
    static E_CARD_STATION_NOT_MATCH = "A kiválasztott megálló nem megfelelő típusú a kijátszott kártyához!";
    static E_NOT_FROM_END = "Új szakasz csak a jelenlegi metróvonal valamelyik végéből indítható!";
    static E_STAT_ALREADY_IN_LINE = "A kijelölt megállóhelyet már érinti a metróvonal!";
    static E_FIRST_ROUND_STATION = "Az első körben csak a metróvonal kezdő megállójából lehet indulni!";
    static E_CROSS = "A kijelölt szakasz már egy másik metróvonal része!";

    static W_WRONG_ORDER = "Az először kijelölt metróállomásnak a jelenlegi metróvonal részének kell lennie!";
        
    static P_FINAL_POINTS = "Gratulálok, a játéknak vége, a végső pontszámod: ";
}

class Game {
    constructor(stations, lines, cards) {
        this.stations = stations;
        this.lines = lines;
        this.cards = cards;

        this.map = Array.from({ length: 10 }, () => Array(10).fill(0));
        this.roundNumber = 0;
        this.turnNumber = 0;
        this.middlePeronCounter = 0;
        this.edgePeronCounter = 0;

        this.from = null;
        this.to = null;
        this.actLine = null;
        this.actCard = null;

        this.isFirstTurn = true;
        this.endOfRound = false;

        this.messageModalTextContent = "";

        this.finalPoints = 0;
        this.trainStationsCount = 0;
    }

    getCardImageSource(card) {
        let imageSrc = imageSourcePath + "/cards/";
        if (card.type === "?") {
            if (card.peron === "középső") {
                return `${imageSrc}J kozep.png`;
            }
            else {
                return `${imageSrc}J szelso.png`;
            }
        }
        if (card.type === "V") {
            return `${imageSrc}valto.png`;
        }
        if (card.peron === "középső") {
            return `${imageSrc}${card.type} kozep.png`;
        }
        return `${imageSrc}${card.type} szelso.png`;
    }

    suffleCards() {
        const cardCount = this.cards.length;
        let suffledCards = [];
        for (let i = 0; i < cardCount; i++) {
            const randomIndex = Math.floor(Math.random() * this.cards.length);
            const removedCard = this.cards.splice(randomIndex, 1)[0];
            suffledCards.push(removedCard);
        }
        this.cards = suffledCards;
    }

    middleCoordinate(coord) {
        return coord * unit + unit / 2;
    }

    setChosenLineCircle() {
        const station = stations.find(s => s.id === this.actLine.start);
        const x = this.middleCoordinate(station.x);
        const y = this.middleCoordinate(station.y);
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", unit / 2.5);
        circle.setAttribute("fill", "#a8a8a8ff");
        circle.setAttribute("stroke-width", "0");
        svg.appendChild(circle);
    }

    convertPointsToPolylineFormat(points) {
        return points.map((value) => {
            return this.middleCoordinate(value[0]) + "," + this.middleCoordinate(value[1]) + " ";
        }).join().trim();
    }

    doesCardMatchStation() {
        // console.log(this.actCard);
        // console.log(this.to);
        if (this.actCard.type === "?") { //vagyis Joker
            return true;
        }
        if (this.to.type === "?") { //vagyis Deák-tér
            return true;
        }
        if (this.to.type === this.actCard.type) { //vagyis a megfelelő típusú megálló
            return true;
        }
        else if(this.from.type === this.actCard.type){
            this.messageModalTextContent = Messages.W_WRONG_ORDER;
            return false;
        }
        return false;
    }

    is45Degrees() {
        //Coordinates
        const minX = Math.min(game.from.pointsPair[0], game.to.pointsPair[0]);
        const maxX = Math.max(game.from.pointsPair[0], game.to.pointsPair[0]);
        const minY = Math.min(game.from.pointsPair[1], game.to.pointsPair[1]);
        const maxY = Math.max(game.from.pointsPair[1], game.to.pointsPair[1]);

        let xStart = minX + 1;
        let yStart = minY + 1;
        while (xStart < maxX && yStart < maxY && this.map[yStart][xStart] === 0) {
            xStart++;
            yStart++;
        }
        if (xStart !== maxX ^ yStart !== maxY) {
            //console.log(xStart, yStart);
            this.messageModalTextContent = Messages.E_NOT_90_OR_45;
            return false;
        }
        else if (xStart !== maxX || yStart !== maxY) {
            //console.log(xStart, yStart);
            this.messageModalTextContent = Messages.E_STATION_BETWEEN;
            return false;
        }
        return true;
    }

    is90Degress() {
        const minX = Math.min(game.from.pointsPair[0], game.to.pointsPair[0]);
        const maxX = Math.max(game.from.pointsPair[0], game.to.pointsPair[0]);
        const minY = Math.min(game.from.pointsPair[1], game.to.pointsPair[1]);
        const maxY = Math.max(game.from.pointsPair[1], game.to.pointsPair[1]);

        if (this.from.pointsPair[0] === this.to.pointsPair[0] || this.from.pointsPair[1] === this.to.pointsPair[1]) {
            //console.log("SZAKASZ");
            if (this.from.pointsPair[0] === this.to.pointsPair[0]) //egyezik az X
            {
                let yStart = minY + 1;
                //a map-ot fordítva kell indexelni, előbb az y, majd az x
                while (yStart < maxY && this.map[yStart][this.from.pointsPair[0]] === 0) {
                    //console.log(this.map[yStart][this.from.pointsPair[0]]);
                    yStart++;
                }
                if (yStart !== maxY) //valóban az út addig üres
                {
                    //console.log(yStart);
                    this.messageModalTextContent = Messages.E_STATION_BETWEEN;
                    return false;
                }
                return true;
            }
            else {
                let xStart = minX + 1;
                while (xStart < maxX && this.map[this.from.pointsPair[1]][xStart] === 0) {
                    //console.log(this.map[this.from.pointsPair[1]][xStart]);
                    xStart++;
                }
                if (xStart !== maxX) //valóban az út addig üres
                {
                    //console.log(xStart);
                    this.messageModalTextContent = Messages.E_STATION_BETWEEN;
                    return false;
                }
                return true;
            }
        }
        // this.drawError = "A két kiválasztott metróvonal nem tartja be a négyzetrács szabályait (nem 90 vagy 45 fokos a behúzni kívánt egyenes)!";
        return false;
    }

    isLineInAnotherMetroLine(){
        for (let i = 0; i < this.roundNumber; i++) {
            lines[i].points.forEach((elem, j) => {
                if (elem[0] === this.from.x && elem[1] === this.from.y && lines[i].points[j+1][0] === this.to.x && lines[i].points[j+1][1] == this.to.y){
                    return true;
                }
                else if (elem[0] === this.to.x && elem[1] === this.to.y && lines[i].points[j+1][0] === this.from.x && lines[i].points[j+1][1] == this.from.y){
                    return true;
                }
            })
        }
        return false;
    }

    isValidMetroLineToDraw() {
        //console.log(this.lines[this.actLine.id].points);
        if (this.to == this.from) {
            this.messageModalTextContent = Messages.E_FROM_TO_EQUAL;
            return false;
        }

        const startStation = this.lines[this.actLine.id].points[0];
        const endStation = this.lines[this.actLine.id].points[this.lines[this.actLine.id].points.length - 1];

        if ((JSON.stringify(startStation) == JSON.stringify(this.to.pointsPair) && JSON.stringify(endStation) == JSON.stringify(this.from.pointsPair)) ||
            JSON.stringify(endStation) == JSON.stringify(this.to.pointsPair) && JSON.stringify(startStation) == JSON.stringify(this.from.pointsPair)) {
            this.messageModalTextContent = Messages.E_BOTH_ARE_ENDS;
            return false;
        }

        if (this.isFirstTurn && this.from.id !== this.actLine.start) { //vagyis az első körben csak a kezdő megálló lehet
            this.messageModalTextContent = Messages.E_FIRST_ROUND_STATION;
            return false;
        }

        if (!this.doesCardMatchStation()) {
            this.messageModalTextContent = Messages.E_CARD_STATION_NOT_MATCH;
            return false;
        }

        //egyenes vonal! fel-le-jobbra-balra
        //mivel a teljes egyenlőséget már lekezeltük, így itt csak elég egy koordinátát nézni
        if (this.is90Degress()) {
            // console.log("HELYES 90 fokos művelet!")
        }
        else if (this.is45Degrees()) {
            // console.log("HELYES 45 fokos művelet!")
        }
        else {
            return false;
        }

        if (!this.isFirstTurn) //itt már vagy a a start vagy a végből megyünk
        {
            // console.log("start:", startStation);
            // console.log("end:", endStation);

            if (this.isLineInAnotherMetroLine()){
                this.messageModalTextContent = Messages.E_CROSS;
                return false;
            }

            if (JSON.stringify(startStation) == JSON.stringify(this.to.pointsPair)
                || JSON.stringify(endStation) == JSON.stringify(this.to.pointsPair)) {
                //itt át kell írni a message-t!
                this.messageModalTextContent = Messages.W_WRONG_ORDER;
                return false;
            }

            if (!(JSON.stringify(startStation) == JSON.stringify(this.from.pointsPair) ||
                JSON.stringify(endStation) == JSON.stringify(this.from.pointsPair))) {
                this.messageModalTextContent = Messages.E_NOT_FROM_END;
                return false;
            }

            if (this.actLine.stations.includes(this.to)) {
                this.messageModalTextContent = Messages.E_STAT_ALREADY_IN_LINE;
                return false;
            }
        }
        return true;
    }

    createMap() {
        stations.forEach((station) => {
            this.map[station.y][station.x] = 1;
        });
    }

    removeSelectedLineToDraw() {
        this.from = null;
        this.to = null;

        setTimeout(() => {
            chosenFromImage.classList.remove("chosen-line");
            chosenToImage.classList.remove("chosen-line");
        }, 500);
    }

    drawMetroLine() {
        if (!this.isValidMetroLineToDraw()) {
            this.showMessageModal();
            this.removeSelectedLineToDraw();
            return false;
        }

        const actLinePointsArray = this.lines[this.actLine.id].points;
        const newLinePolyline = document.createElementNS(SVG_NS, "polyline");
        // console.log(this.lines);
        const endStation = actLinePointsArray[actLinePointsArray.length - 1];
        //itt nem mindegy, melyiket hova teszem
        //első körben mindig a végére, és akkor is, ha az end-et jelöltük meg!
        if (this.isFirstTurn || JSON.stringify(endStation) == JSON.stringify(this.from.pointsPair)) {
            actLinePointsArray.push([this.from.x, this.from.y]);
            actLinePointsArray.push([this.to.x, this.to.y]);
            this.actLine.stations.push(this.to);
            //console.log("bimm");
        }
        else {
            actLinePointsArray.unshift([this.from.x, this.from.y]);
            actLinePointsArray.unshift([this.to.x, this.to.y]);
            this.actLine.stations.unshift(this.to);
            //console.log("bamm");
        }
        //osszPont számolása miatt a pályaudvarokat számon kell tartanunk
        if (this.to.train) {
            this.trainStationsCount++;
            this.trainStationCounterCsuszkaMove();
        }
        // console.log(this.actLine.stations);
        const convertedPoints = this.convertPointsToPolylineFormat(actLinePointsArray);
        // console.log(this.metroPoints[this.actLine.id]);
        newLinePolyline.setAttribute("points", convertedPoints);
        newLinePolyline.setAttribute("style", `fill:none;stroke:${this.actLine.color};stroke-width:15;opacity:0.9`);
        //metroLinePolyline.setAttribute("z-index", "-1");
        svg.appendChild(newLinePolyline);
        this.removeSelectedLineToDraw();
        // console.log(this.lines[this.actLine.id]);
        return true;
    }

    start() {
        this.generateLineRandomOrder();
        this.setDefaultValues();
        this.render();
        this.createMap();
        this.newRound();
    }

    newRound() {
        //vissza kell állítani csomó változót default-ra, pl a kártyákat!
        this.isFirstTurn = true;
        this.roundNumber++;
        // roundCounterHeading.textContent = `${this.actRound}. kör:\t${this.actTurn + 1}. forduló`;
        this.suffleCards();
        // console.log(this.actLine.start);
        this.setChosenLineCircle();
        // while(!this.isRoundEnd()){
        this.newTurn();
        // }
    }

    setDefaultValues() {
        this.turnNumber = 0;
        this.messageModalTextContent = "";

        // this.actLine = null;
        this.actCard = null;
        this.isFirstTurn = true;
        this.endOfRound = false;

        this.middlePeronCounter = 0;
        this.edgePeronCounter = 0;

        this.actLine = this.lines[this.roundNumber];
        //console.log("actRound: ", this.roundNumber);
        metroLineHeading.textContent = `${this.actLine.name}`;
        metroLineHeading.style.color = this.actLine.color;
    }

    trainStationCounterCsuszkaMove() {
        //ha elértük a maxot, nem mozog tovább
        if (this.trainStationsCount < 10) {
            scoreTrackDiv.children[this.trainStationsCount].classList.add('train-track');
            if (this.trainStationsCount != 0) {
                scoreTrackDiv.children[this.trainStationsCount - 1].classList.remove('train-track');
            }
        }
    }

    newTurn() {
        this.turnNumber++;
        //console.log(this.turnNumber);
        const card = this.cards.pop();
        this.cards.unshift(card); //hogy újra ki tudjuk húzni
        // console.log(card);
        cardDrawnImage.src = this.getCardImageSource(card);

        if (cardDrawnImage.src.includes("szelso")) {
            this.edgePeronCounter++;
        }
        else {
            this.middlePeronCounter++;
            // trainStationCounterCsuszkaMove();
        }

        this.actCard = card;
        roundCounterHeading.textContent = `${this.roundNumber}. kör:\t${this.turnNumber}. forduló`;

        if (this.middlePeronCounter == 5 || this.edgePeronCounter == 5) {
            this.endOfRound = true;
            cardDrawnImage.removeEventListener('click', handleCardClick);
            endRoundButton.classList.add("visible");
            return;
        }
        // console.log("uj kartya!");
        //console.log("middle: ", this.middlePeronCounter, "end: ", this.edgePeronCounter);
        //console.log(this.turnNumber);
    }

    PK() {
        const districtsUnique = new Set();
        this.actLine.stations.forEach((station) => {
            districtsUnique.add(station.district);
        });
        pointingSquares[this.roundNumber - 1].value = districtsUnique.size;
        return districtsUnique.size;
    }

    PM() {
        const districts = this.actLine.stations.map((station) => station.district);
        const countOfDistricts = districts.map((districtID) => [districtID, districts.filter((disctrict) => disctrict == districtID).length]);
        let maxCountIndex = 1;
        for (let i = 0; i < countOfDistricts.length; i++) {
            if (countOfDistricts[i][1] > countOfDistricts[maxCountIndex][1]) {
                maxCountIndex = i;
            }
        }
        pointingSquares[this.roundNumber - 1 + 6].value = countOfDistricts[maxCountIndex][1];
        return countOfDistricts[maxCountIndex][1];
    }

    PD() {
        let countOfDunaCross = 0;
        for (let i = 0; i < this.actLine.stations.length - 1; i++) {
            if (this.actLine.stations[i].side != this.actLine.stations[i + 1].side) {
                countOfDunaCross++;
            }
        }
        pointingSquares[this.roundNumber - 1 + 12].value = countOfDunaCross;
        return countOfDunaCross;
    }

    CSP() {
        //Map: [stat1, metroLinesCount1],[]
        const stationsByNumberOfLinesMap = new Map();
        lines.forEach((line) => {
            line.stations.forEach((station) => {
                if (stationsByNumberOfLinesMap.has(station.id)) {
                    let previousValue = stationsByNumberOfLinesMap.get(station.id);
                    stationsByNumberOfLinesMap.set(station.id, previousValue += 1);
                }
                else {
                    stationsByNumberOfLinesMap.set(station.id, 1);
                }
            })
        });
        console.log(stationsByNumberOfLinesMap);
        let CSP2 = 0;
        let CSP3 = 0;
        let CSP4 = 0;
        stationsByNumberOfLinesMap.forEach((metroLineCount, _) => {
            if (metroLineCount == 2) {
                CSP2++;
            }
            if (metroLineCount == 3) {
                CSP3++;
            }
            if (metroLineCount == 4) {
                CSP4++;
            }
        });
        pointingSquares[4].value = CSP2;
        pointingSquares[10].value = CSP3;
        pointingSquares[16].value = CSP4;
        CSP2 *= 2;
        CSP3 *= 5;
        CSP4 *= 9;
        pointingSquares[5].value = CSP2;
        pointingSquares[11].value = CSP3;
        pointingSquares[17].value = CSP4;
        console.log(CSP2);
        console.log(CSP3);
        console.log(CSP4);
        return CSP2 + CSP3 + CSP4;
    }

    calculateRoundPoints() {
        const actRoundPoints = (this.PK() * this.PM()) + this.PD();
        console.log(this.actLine.stations);
        console.log(this.PK());
        console.log(this.PM());
        console.log(this.PD());
        this.finalPoints += actRoundPoints;
        pointingSquares[this.roundNumber - 1 + 18].value = actRoundPoints;
        return actRoundPoints;
    }

    calculateFinalPoints() {
        if (this.trainStationsCount > 10) {
            this.trainStationsCount = 10;
        }
        pointingSquares[22].value = this.finalPoints;
        pointingSquares[23].value = pointsByTrainStations[this.trainStationsCount];
        this.finalPoints += pointsByTrainStations[this.trainStationsCount];
        let csp = this.CSP();
        this.finalPoints += csp;
        console.log(this.finalPoints);
        pointingSquares[pointingSquares.length - 1].value = csp;
        finalPointsHeading.innerHTML = `Végső pontszám: ${this.finalPoints}`;
        this.messageModalTextContent = Messages.P_FINAL_POINTS;
        this.showMessageModal();
    }

    endGame() {
        //console.log("A játéknak vége, a végső pontszámítás következik!");
        this.calculateFinalPoints();
        clearInterval(timer);
    }

    generateLineRandomOrder() {
        let i = this.lines.length;
        let j;
        let temp;
        while (--i > 0) {
            j = Math.floor(Math.random() * (i + 1));
            temp = this.lines[j];
            this.lines[j] = this.lines[i];
            this.lines[i] = temp;
        }
    }

    renderStationTrack() {
        pointsByTrainStations.forEach(value => {
            const input = document.createElement("input");
            input.type = "text";
            input.readOnly = true;
            input.classList.add("track-box");
            input.value = value;
            scoreTrackDiv.appendChild(input);
        });
    }

    showMessageModal() {
        let message = this.messageModalTextContent;
        if (message == Messages.W_WRONG_ORDER) {
            messageModalTitle.textContent = "⚠️ Figyelmeztetés ⚠️";
        }
        else if (message == Messages.P_FINAL_POINTS) {
            messageModalTitle.textContent = "🏆 Győzelem 🏆";
            message += `${this.finalPoints} pont!`;
        }
        else {
            messageModalTitle.textContent = "❌ Hiba ❌";
        }
        messageModalText.textContent = message;
        console.log(message);
        messageModal.classList.add("visible");
    }

    render() {
        metroLineHeading.style.fontWeight = "bold";
        playerHeading.textContent = playerName;
        unit = gameBoardContainer.clientWidth / 10;
        renderDuna();
        renderHorizontalVerticalLines();
        renderDiagonalLines();
        renderStations();
        this.renderStationTrack();
        this.trainStationCounterCsuszkaMove();
        gameBoardContainer.appendChild(svg);
    }
}

function tick() {
    s++;
    m = m + Math.floor(s / 60);
    s = Math.floor(s % 60);
    timerHeading.innerHTML = `${m < 10 ? "0" : ""}` + m + ":" + `${s < 10 ? "0" : ""}` + s;
}

function renderDuna() {
    const dunaPoints = [
        [6, 0], [6, 3], [5, 4], [5, 7], [7, 9], [7, 10]
    ]

    const polyline = document.createElementNS(SVG_NS, "polyline");

    const convertedPoints = dunaPoints.map((value) => {
        return value[0] * unit + "," + value[1] * unit + " ";
    }).join().trim();

    polyline.setAttribute("points", convertedPoints);
    polyline.setAttribute("style", "fill:none;stroke:#94DCFF;stroke-width:15;opacity:0.9");
    svg.appendChild(polyline);
}

function renderStations() {
    stations.forEach((station) => {
        const img = document.createElement("img");

        if (station.type === "?") {
            img.src = `${imageSourcePath}Deak.png`;
        }
        else if (!station.train) {
            img.src = `${imageSourcePath}${station.type}.png`;
        }
        else {
            img.src = `${imageSourcePath}${station.type} station.png`;
        }

        img.width = unit * 0.7;
        img.style.position = "absolute";
        img.style.zIndex = "1";
        img.style.borderRadius = "50%";
        img.style.left = (station.x * unit + (unit - img.width) / 2) + "px";
        img.style.top = (station.y * unit + (unit - img.width) / 2) + "px";
        img.dataset.stationId = station.id;
        gameBoardContainer.appendChild(img);
    })
    // console.log(gameBoardContainer.children);

    lines.forEach((line) => {
        gameBoardContainer.children[line.start].src = `${imageSourcePath}${stations[line.start].type} main.png`;
    });
}

function createLine(x1, y1, x2, y2) {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("stroke", "#D5D5D5");
    line.setAttribute("stroke-width", "15");
    line.setAttribute("opacity", "0.4");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    // line.setAttribute("position", "absolute");
    // line.setAttribute("z-index", "-1");
    svg.appendChild(line);
}

function renderHorizontalVerticalLines() {
    for (let i = 0; i < 10; i++) {
        createLine(unit / 2 + i * unit, 0, unit / 2 + i * unit, unit * 10); //ez a horizontális
        createLine(0, unit / 2 + i * unit, unit * 10, unit / 2 + i * unit); // ez a vertikális
    }
}

function renderDiagonalLines() {
    for (let i = 0; i < 19; i++) {
        createLine(unit * (i + 1), 0, 0, unit * (i + 1));
    }

    for (let i = 10; i > -9; i--) {
        createLine(0, unit * (i - 1), unit * (10 - i + 1), 10 * unit);
    }
}

const stations = stationsJSON.map(s => new Station(s.id, s.x, s.y, s.type, s.train, s.side, s.district));
const lines = linesJSON.map(l => new Line(l.id, l.name, l.color, l.start));
const cards = cardsJSON.map(c => new Card(c.type, c.peron));

// const messages = new Messages();
const game = new Game(stations, lines, cards);

game.start();

function getStationById(id) {
    return stations.find(station => station.id === id);
}

const handleCardClick = () => {
    game.newTurn();
};

const handleGameBoardClick = (e) => {
    if (e.target.matches("img")) {
        e.target.classList.add("chosen-line");
        if (game.from == null) {
            game.from = getStationById(parseInt(e.target.dataset.stationId));
            chosenFromImage = e.target;
        }
        else {
            game.to = getStationById(parseInt(e.target.dataset.stationId));
            chosenToImage = e.target;
            // console.log("from:", game.from);
            // console.log("to:", game.to);
            if (game.drawMetroLine()) {
                game.isFirstTurn = false;
                if (game.endOfRound) {
                    gameBoardContainer.removeEventListener('click', handleGameBoardClick);
                    game.endOfRound = false;
                }
                else {
                    game.newTurn();
                }
            }
        }
        //console.log(getStationById(parseInt(e.target.dataset.stationId)));
    }
};

gameBoardContainer.addEventListener("click", handleGameBoardClick);

endRoundButton.addEventListener('click', () => {
    // alert("Új forduló következik, pontszámítás!");
    game.turnNumber = 0;
    const points = game.calculateRoundPoints();
    console.log("Forduló pontjai:", points);
    if (game.roundNumber < 4) {
        game.setDefaultValues();
        game.newRound();
        cardDrawnImage.addEventListener('click', handleCardClick);
        gameBoardContainer.addEventListener('click', handleGameBoardClick);
    }
    else {
        setTimeout(() => {
            game.endGame();
        }, 1000);
    }
    endRoundButton.classList.remove("visible");
})

closeButton.addEventListener('click', () => {
    messageModal.classList.remove('visible');
});

cardDrawnImage.addEventListener('click', handleCardClick);