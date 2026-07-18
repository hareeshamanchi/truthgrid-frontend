import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette:{

        mode:"light",

        primary:{
            main:"#2563EB"
        },

        secondary:{
            main:"#64748B"
        },

        success:{
            main:"#22C55E"
        },

        warning:{
            main:"#F59E0B"
        },

        error:{
            main:"#EF4444"
        },

        background:{
            default:"#F8FAFC",
            paper:"#FFFFFF"
        },

        text:{
            primary:"#111827",
            secondary:"#6B7280"
        }

    },

    typography:{

        fontFamily:[
            "Poppins",
            "sans-serif"
        ].join(","),

        h3:{
            fontWeight:700
        },

        h4:{
            fontWeight:700
        },

        h5:{
            fontWeight:600
        },

        h6:{
            fontWeight:600
        },

        button:{
            textTransform:"none",
            fontWeight:600
        }

    },

    shape:{
        borderRadius:12
    },

    components:{

        MuiPaper:{

            styleOverrides:{

                root:{
                    borderRadius:18,
                    boxShadow:"0 12px 30px rgba(0,0,0,.08)"
                }

            }

        },

        MuiButton:{

            styleOverrides:{

                root:{

                    height:52,

                    borderRadius:12,

                    fontSize:"15px",

                    fontWeight:600

                }

            }

        },

        MuiOutlinedInput:{

            styleOverrides:{

                root:{

                    borderRadius:12,

                    background:"#fff",

                    transition:"0.3s",

                    "&:hover":{

                        boxShadow:"0 3px 10px rgba(37,99,235,.10)"

                    },

                    "&.Mui-focused":{

                        boxShadow:"0 0 0 4px rgba(37,99,235,.12)"

                    }

                }

            }

        },

        MuiTextField:{

            defaultProps:{
                fullWidth:true,
                variant:"outlined"
            }

        }

    }

});

export default theme;