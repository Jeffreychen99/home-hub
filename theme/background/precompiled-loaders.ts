export const loaders: Record<string,()=>any> = {
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);\n    drawCallIdx += 1;\n    // TEX1\n    \n    const arrayOffset14 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[14];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[14].getUint16(arrayOffset14 + 0) / 16384), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[14].getUint16(arrayOffset14 + 2) / 16384), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);
    drawCallIdx += 1;
    // TEX1
    
    const arrayOffset14 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[14];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[14].getUint16(arrayOffset14 + 0) / 16384), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[14].getUint16(arrayOffset14 + 2) / 16384), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getUint16(arrayOffset13 + 0) / 16384), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getUint16(arrayOffset13 + 2) / 16384), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // CLR0\n    \n    var _T11 = (dlView.getUint8(drawCallIdx + 0) << 16) | (dlView.getUint8(drawCallIdx + 1) << 8) | (dlView.getUint8(drawCallIdx + 2));\n    dstVertexDataView.setUint8(dstVertexDataOffs + 16, (((_T11 >>> 18) & 0x3F) / 0x3F) * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 17, (((_T11 >>> 12) & 0x3F) / 0x3F) * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 18, (((_T11 >>>  6) & 0x3F) / 0x3F) * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 19, (((_T11 >>>  0) & 0x3F) / 0x3F) * 0xFF);\n\n    drawCallIdx += 3;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // CLR0
    
    var _T11 = (dlView.getUint8(drawCallIdx + 0) << 16) | (dlView.getUint8(drawCallIdx + 1) << 8) | (dlView.getUint8(drawCallIdx + 2));
    dstVertexDataView.setUint8(dstVertexDataOffs + 16, (((_T11 >>> 18) & 0x3F) / 0x3F) * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 17, (((_T11 >>> 12) & 0x3F) / 0x3F) * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 18, (((_T11 >>>  6) & 0x3F) / 0x3F) * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 19, (((_T11 >>>  0) & 0x3F) / 0x3F) * 0xFF);

    drawCallIdx += 3;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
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
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
    // POS
    
    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);
    drawCallIdx += 2;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // CLR0\n    \n    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);\n\n    drawCallIdx += 4;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    // CLR0
    
    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);

    drawCallIdx += 4;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // CLR0\n    \n    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);\n\n    drawCallIdx += 4;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
    // POS
    
    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);
    drawCallIdx += 2;
    // CLR0
    
    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);

    drawCallIdx += 4;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 2;\n    // CLR0\n    \n    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);\n    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);\n\n    drawCallIdx += 4;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 2;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    // CLR0
    
    dstVertexDataView.setUint8(dstVertexDataOffs + 16, dlView.getUint8(drawCallIdx + 0) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 17, dlView.getUint8(drawCallIdx + 1) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 18, dlView.getUint8(drawCallIdx + 2) / 0xFF * 0xFF);
    dstVertexDataView.setUint8(dstVertexDataOffs + 19, dlView.getUint8(drawCallIdx + 3) / 0xFF * 0xFF);

    drawCallIdx += 4;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint16(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 2;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // PNMTXIDX\n    \n    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);\n    drawCallIdx += 1;\n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
"use strict";


function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            
    // PNMTXIDX
    
    dstVertexDataView.setFloat32(dstVertexDataOffs + 12, (dlView.getUint8(drawCallIdx) / 3), true);
    drawCallIdx += 1;
    // POS
    
    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, (vtxArrayViews[9].getInt16(arrayOffset9 + 0) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, (vtxArrayViews[9].getInt16(arrayOffset9 + 2) / 2048), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, (vtxArrayViews[9].getInt16(arrayOffset9 + 4) / 2048), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
},
"\n\"use strict\";\n\n\nfunction run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {\n    for (let i = 0; i < drawCalls.length; i++) {\n        const drawCall = drawCalls[i];\n\n        let drawCallIdx = drawCall.srcOffs;\n        for (let j = 0; j < drawCall.vertexCount; j++) {\n            \n    // POS\n    \n    const arrayOffset9 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[9];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 0, vtxArrayViews[9].getFloat32(arrayOffset9 + 0), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 4, vtxArrayViews[9].getFloat32(arrayOffset9 + 4), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 8, vtxArrayViews[9].getFloat32(arrayOffset9 + 8), true);\n    drawCallIdx += 1;\n    // NRM\n    \n    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);\n    drawCallIdx += 1;\n    // TEX0\n    \n    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);\n    drawCallIdx += 1;\n    // TEX1\n    \n    const arrayOffset14 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[14];\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 36, (vtxArrayViews[14].getInt16(arrayOffset14 + 0) / 8192), true);\n    dstVertexDataView.setFloat32(dstVertexDataOffs + 40, (vtxArrayViews[14].getInt16(arrayOffset14 + 2) / 8192), true);\n    drawCallIdx += 1;\n            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];\n        }\n    }\n}\n\n\nreturn function() {\n    return run;\n}();\n":function(){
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
    // NRM
    
    const arrayOffset10 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[10];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 16, (vtxArrayViews[10].getInt8(arrayOffset10 + 0) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 20, (vtxArrayViews[10].getInt8(arrayOffset10 + 1) / 64), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 24, (vtxArrayViews[10].getInt8(arrayOffset10 + 2) / 64), true);
    drawCallIdx += 1;
    // TEX0
    
    const arrayOffset13 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[13];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 28, (vtxArrayViews[13].getInt16(arrayOffset13 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 32, (vtxArrayViews[13].getInt16(arrayOffset13 + 2) / 8192), true);
    drawCallIdx += 1;
    // TEX1
    
    const arrayOffset14 = (dlView.getUint8(drawCallIdx)) * vtxArrayStrides[14];
    dstVertexDataView.setFloat32(dstVertexDataOffs + 36, (vtxArrayViews[14].getInt16(arrayOffset14 + 0) / 8192), true);
    dstVertexDataView.setFloat32(dstVertexDataOffs + 40, (vtxArrayViews[14].getInt16(arrayOffset14 + 2) / 8192), true);
    drawCallIdx += 1;
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}


return function() {
    return run;
}();
}
};
