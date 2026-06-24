var wms_layers = [];

var format_newExport_Output_3_0 = new ol.format.GeoJSON();
var features_newExport_Output_3_0 = format_newExport_Output_3_0.readFeatures(json_newExport_Output_3_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_newExport_Output_3_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_newExport_Output_3_0.addFeatures(features_newExport_Output_3_0);
var lyr_newExport_Output_3_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_newExport_Output_3_0, 
                style: style_newExport_Output_3_0,
                popuplayertitle: 'new — Export_Output_3',
                interactive: true,
                title: '<img src="styles/legend/newExport_Output_3_0.png" /> new — Export_Output_3'
            });

lyr_newExport_Output_3_0.setVisible(true);
var layersList = [lyr_newExport_Output_3_0];
lyr_newExport_Output_3_0.set('fieldAliases', {'LUASWH': 'LUASWH', 'WADMKC': 'WADMKC', 'KEPADATAN': 'KEPADATAN', });
lyr_newExport_Output_3_0.set('fieldImages', {'LUASWH': '', 'WADMKC': '', 'KEPADATAN': '', });
lyr_newExport_Output_3_0.set('fieldLabels', {'LUASWH': 'no label', 'WADMKC': 'no label', 'KEPADATAN': 'no label', });
lyr_newExport_Output_3_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});