sap.ui.define(["sap/ui/core/UIComponent","sap/ui/core/mvc/Controller","sap/ui/model/Filter","sap/ui/model/FilterOperator"],(UIComponent, Controller, Filter, FilterOperator)=>{
  "use strict";
  const App= Controller.extend("elw.task.controller.HomePage",{
    onInit(){
    
    },
    onFilterEmployee(event){
         const filter=[];
         const query=event.getParameter("query");
         if(query){
          filter.push(new Filter("FullName", FilterOperator.Contains, query))
         }
         const list=this.byId("list1");
         const binding = list?.getBinding("items");
         binding?.filter(filter);
    },
    onEmployeeDetails(event){
      const item=event.getSource();
      const router= UIComponent.getRouterFor(this);
      router.navTo("employee", {
				empPath: window.encodeURIComponent(item.getBindingContext("employee").getPath().substring(1))
			});
    }
  });
  ;
  return App;
})


