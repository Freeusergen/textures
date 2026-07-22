const fs = require("fs");
const path = require("path");


const UI_FOLDER = "./resource_pack/ui";


let files = [];


function scan(folder){

    if(!fs.existsSync(folder)){
        console.log("Missing UI folder");
        return;
    }


    for(const file of fs.readdirSync(folder)){


        const full =
        path.join(folder,file);



        const stat =
        fs.statSync(full);



        if(stat.isDirectory()){

            scan(full);

        }


        else if(file.endsWith(".json")){


            files.push({

                name:
                path.basename(
                    file,
                    ".json"
                ),


                path:
                full
                .replace(
                    "resource_pack/",
                    ""
                )
                .replaceAll("\\","/")

            });


        }

    }

}



console.log("Scanning UI...");


scan(UI_FOLDER);



fs.writeFileSync(
"ui.json",
JSON.stringify(
files,
null,
2
)
);



console.log(
`Generated ${files.length} UI files`
);