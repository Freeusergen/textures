const fs = require("fs");
const path = require("path");

const TEXTURE_FOLDER = "./resource_pack/textures";

let textures = [];


function scanFolder(folder) {

    if (!fs.existsSync(folder)) {
        console.log("Missing folder:", folder);
        return;
    }


    const files = fs.readdirSync(folder);


    for (const file of files) {


        const fullPath =
        path.join(folder,file);


        const stat =
        fs.statSync(fullPath);



        if(stat.isDirectory()){

            scanFolder(fullPath);

        }



        else if(
            file.endsWith(".png")
        ){

            let relative =
            fullPath
            .replace(
                "resource_pack/",
                ""
            )
            .replaceAll("\\","/");



            textures.push({

                name:
                path
                .basename(file,".png"),

                path:
                relative

            });


        }


    }


}



console.log("Scanning textures...");


scanFolder(TEXTURE_FOLDER);



fs.writeFileSync(
    "textures.json",
    JSON.stringify(
        textures,
        null,
        2
    )
);



console.log(
`Generated ${textures.length} textures`
);