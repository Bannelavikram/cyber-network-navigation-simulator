function Dijkstra(graph,start,target){


    let distance={};

    let previous={};

    let visited=new Set();



    graph.getNodes().forEach(node=>{

        distance[node]=Infinity;

    });



    distance[start]=0;



    while(visited.size < graph.getNodes().length){


        let current=null;



        graph.getNodes().forEach(node=>{


            if(
                !visited.has(node)
                &&
                (
                    current===null ||
                    distance[node] < distance[current]
                )
            ){

                current=node;

            }


        });



        if(current===null)
            break;



        visited.add(current);



        graph.getNeighbors(current).forEach(neighbor=>{


            let newDistance =
            distance[current]+neighbor.weight;



            if(newDistance < distance[neighbor.node]){


                distance[neighbor.node]=newDistance;

                previous[neighbor.node]=current;


            }


        });



    }



    let path=[];

    let current=target;



    while(current){


        path.unshift(current);


        if(current===start)
            break;


        current=previous[current];


    }



    return {

        path:path[0]===start ? path : [],

        distance:distance[target]

    };


}



export default Dijkstra;