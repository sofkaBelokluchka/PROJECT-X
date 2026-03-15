ymaps.ready (init);
function init() {
    // Создание карты.
    var myMap = new ymaps.Map ("map", {
        // Координаты центра карты.
        // Порядок по умолчанию: «широта, долгота».
        // Чтобы не определять координаты центра карты вручную, // воспользуйтесь инструментом Определение координат.
        center: [55.6338, 37.5181],
        // Уровень масштабирования. Допустимые значения:
        // от 0 (весь мир) до 19.
        zoom: 15
    });

    console.log("Map initialized!");
    console.log(myMap);

// Функция ymaps.ready() будет вызвана, когда
// загрузятся все компоненты АРІ, а также когда будет готово DOM-дерево.

    // Добавление геообъекта на карту
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.624633, 37.508152]
        }
    });
    // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.630681, 37.514740]
        }
    });
    // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.641450, 37.532581]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.642385, 37.524434]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.639643, 37.531650]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.642784, 37.509864]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.632150, 37.527774]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.632991, 37.521557]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
    var myPlacemark = new ymaps. GeoObject ({
        geometry: {
            type: "Point",
            coordinates: [55.636351, 37.520760]
        }
    });
     // Размещение геообъекта на карте.
    myMap.geoObjects.add (myPlacemark);
}


   