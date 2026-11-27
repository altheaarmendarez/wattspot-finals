-- WattSpot Finals: 10 Quezon City charging stations
-- price = ₱ per kWh (0 = free charging), stock = free plugs right now
-- Quezon City Hall is sold out (0 free plugs); Ayala Malls Cloverleaf is low stock (1 free plug).

insert into products (sku, name, category, price, stock) values
 ('WS-UPTC',  'UP Town Center',                     'Diliman',        26.00, 4),
 ('WS-SMNE',  'SM City North EDSA',                 'Bagong Pag-asa', 24.00, 3),
 ('WS-EWM',   'Eastwood Mall',                      'Bagumbayan',      0.00, 3),
 ('WS-TRN',   'TriNoma',                            'Bagong Pag-asa', 25.00, 3),
 ('WS-GWA',   'Gateway Mall, Araneta City',         'Cubao',          24.00, 3),
 ('WS-CLV',   'Ayala Malls Cloverleaf',             'Balingasa',      27.00, 1),
 ('WS-VRT',   'Ayala Malls Vertis North',           'Bagong Pag-asa', 26.00, 3),
 ('WS-QCH',   'Quezon City Hall EV Parking',        'Diliman',         0.00, 0),
 ('WS-CWH',   'Commonwealth Ave 24/7 Charging Hub', 'Batasan Hills',  28.00, 2),
 ('WS-RMG',   'Robinsons Magnolia',                 'New Manila',     25.00, 3);
