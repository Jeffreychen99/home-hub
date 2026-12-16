export const featureLoaders:Record<string,()=>any>={"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 32768), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 32768), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);
    drawCallIdx += 2;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 32768), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 32768), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 32768), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 32768), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);
    drawCallIdx += 2;
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 32768), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 32768), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
}};